/**
 * Judge0 Code Execution Service
 * Handles isolated code execution strictly through Judge0 CE API.
 *
 * SECURITY MANDATES:
 * 1. Zero local code execution (no eval, no child_process, no host workers).
 * 2. Fail closed: Returns unavailable (503) if Judge0 is unconfigured, unreachable, or timed out.
 * 3. Never logs credentials, source code, hidden inputs, or expected outputs.
 * 4. Strictly suppresses hidden test case inputs and outputs from error and return payloads.
 * 5. Enforces hard CPU, memory, wall-time, process count, stdin, code, and output size caps.
 */

const MAX_CODE_SIZE_BYTES = 64 * 1024; // 64 KB
const MAX_STDIN_SIZE_BYTES = 64 * 1024; // 64 KB
const MAX_OUTPUT_SIZE_BYTES = 64 * 1024; // 64 KB
const NETWORK_TIMEOUT_MS = 10000; // 10 seconds HTTP timeout per request
const POLL_INTERVAL_MS = 750; // Polling interval for queued/processing submissions
const POLL_DEADLINE_MS = 15000; // Max total async polling deadline (15s)

// Official Judge0 CE v1.13.1 pinned default language IDs
const DEFAULT_LANGUAGE_IDS = {
  c: 50,      // C (GCC 9.2.0)
  cpp: 54,    // C++ (GCC 9.2.0)
  java: 62,   // Java (OpenJDK 13.0.1)
  python: 71  // Python (3.8.1)
};

// In-memory cache for verified language mapping against live Judge0 /languages
let verifiedLanguageCache = null;

/**
 * Resets cached Judge0 language ID mappings (primarily for testing).
 */
const clearLanguageCache = () => {
  verifiedLanguageCache = null;
};

/**
 * Returns configured Judge0 base URL trimmed without trailing slashes.
 * @returns {string}
 */
const getBaseUrl = () => {
  const url = process.env.JUDGE0_API_URL;
  return typeof url === 'string' ? url.trim().replace(/\/+$/, '') : '';
};

/**
 * Resolves configured Judge0 authentication token without exposing secret values.
 * Supports self-hosted AUTHN_TOKEN via JUDGE0_AUTH_TOKEN or JUDGE0_API_KEY.
 * @returns {string}
 */
const getAuthToken = () => {
  const token = process.env.JUDGE0_AUTH_TOKEN || process.env.JUDGE0_API_KEY || '';
  return typeof token === 'string' ? token.trim() : '';
};

/**
 * Checks whether Judge0 execution engine is configured via environment variables.
 * @returns {boolean}
 */
const isConfigured = () => {
  return getBaseUrl().length > 0;
};

/**
 * Safely inspects configuration status without leaking keys, tokens, or endpoints.
 * @returns {object}
 */
const getStatus = () => {
  const authSet = getAuthToken().length > 0;
  return {
    configured: isConfigured(),
    authKeySet: authSet,
    authTokenSet: authSet,
    authHostSet: !!(process.env.JUDGE0_API_HOST && process.env.JUDGE0_API_HOST.trim().length > 0)
  };
};

/**
 * Resolves Judge0 HTTP headers cleanly for self-hosted (AUTHN_TOKEN) and RapidAPI setups.
 * @returns {object}
 */
const getHeaders = () => {
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  };

  const authToken = getAuthToken();
  const apiHost = process.env.JUDGE0_API_HOST ? process.env.JUDGE0_API_HOST.trim() : '';

  if (authToken) {
    headers['X-Auth-Token'] = authToken;
    if (apiHost) {
      headers['X-RapidAPI-Key'] = authToken;
    }
  }

  if (apiHost) {
    headers['X-RapidAPI-Host'] = apiHost;
  }

  return headers;
};

/**
 * Deterministically resolves Judge0 language IDs from a /languages payload.
 * Prevents substring collisions (e.g. JavaScript matching 'java' or Python 2 overriding Python 3)
 * and prefers pinned official Judge0 CE defaults when present.
 *
 * @param {Array<{id: number, name: string}>} languages
 * @returns {{c: number, cpp: number, java: number, python: number}}
 */
const resolveLanguageMap = (languages) => {
  const resolved = { ...DEFAULT_LANGUAGE_IDS };
  if (!Array.isArray(languages) || languages.length === 0) {
    return resolved;
  }

  const pickMatch = (matcher, defaultId) => {
    const candidates = languages.filter(
      (lang) =>
        lang &&
        typeof lang.id === 'number' &&
        Number.isInteger(lang.id) &&
        typeof lang.name === 'string' &&
        matcher(lang.name.trim())
    );

    if (candidates.length === 0) return defaultId;

    // Prefer pinned official default ID when present & valid
    const exactDefault = candidates.find((c) => c.id === defaultId);
    if (exactDefault) return exactDefault.id;

    // Otherwise deterministically prefer GCC/OpenJDK/latest highest ID
    candidates.sort((a, b) => b.id - a.id);
    return candidates[0].id;
  };

  resolved.c = pickMatch(
    (name) => /^c\s*\((gcc|clang)/i.test(name) && !/^c\+\+/i.test(name),
    DEFAULT_LANGUAGE_IDS.c
  );
  resolved.cpp = pickMatch(
    (name) => /^c\+\+\s*\((g\+\+|gcc|clang)/i.test(name),
    DEFAULT_LANGUAGE_IDS.cpp
  );
  resolved.java = pickMatch(
    (name) => /^java\s*(\(|$)/i.test(name) && !/javascript/i.test(name),
    DEFAULT_LANGUAGE_IDS.java
  );
  resolved.python = pickMatch(
    (name) => /^python\s*\(?\s*3/i.test(name),
    DEFAULT_LANGUAGE_IDS.python
  );

  return resolved;
};

/**
 * Verifies or discovers the Judge0 language ID for a supported language.
 * @param {string} language - 'c' | 'cpp' | 'java' | 'python'
 * @returns {Promise<number>}
 */
const getLanguageId = async (language) => {
  const normalized = (language || '').toLowerCase().trim();
  if (!DEFAULT_LANGUAGE_IDS[normalized]) {
    throw new Error(`Unsupported programming language: '${language}'. Supported: c, cpp, java, python`);
  }

  if (verifiedLanguageCache && verifiedLanguageCache[normalized]) {
    return verifiedLanguageCache[normalized];
  }

  if (isConfigured()) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);

      const baseUrl = getBaseUrl();
      const response = await fetch(`${baseUrl}/languages`, {
        method: 'GET',
        headers: getHeaders(),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const languages = await response.json();
        if (Array.isArray(languages)) {
          verifiedLanguageCache = resolveLanguageMap(languages);
          return verifiedLanguageCache[normalized];
        }
      }
    } catch {
      // Fall back to pinned defaults if /languages probe transiently fails
    }
  }

  return DEFAULT_LANGUAGE_IDS[normalized];
};

/**
 * Returns strict sandbox execution limits based on the selected language.
 * @param {string} language
 * @returns {object}
 */
const getExecutionLimits = (language) => {
  const isJvmOrInterpreted = language === 'java' || language === 'python';
  const isJava = language === 'java';

  return {
    cpu_time_limit: isJvmOrInterpreted ? 3.0 : 2.0,
    cpu_extra_time: 0.5,
    wall_time_limit: 5.0,
    memory_limit: isJava ? 256000 : 128000,
    stack_limit: 64000,
    max_processes_and_or_threads: 64,
    max_file_size: 1024,
    enable_network: false
  };
};

/**
 * Base64 encode string safely for Judge0 payload.
 */
const toBase64 = (str) => {
  if (typeof str !== 'string') return '';
  return Buffer.from(str, 'utf8').toString('base64');
};

/**
 * Base64 decode string safely from Judge0 response.
 */
const fromBase64 = (str) => {
  if (!str || typeof str !== 'string') return '';
  try {
    return Buffer.from(str, 'base64').toString('utf8');
  } catch {
    return '';
  }
};

/**
 * Truncates output to the maximum allowed safe buffer size (64 KB).
 */
const sanitizeOutput = (output) => {
  if (!output || typeof output !== 'string') return '';
  if (Buffer.byteLength(output, 'utf8') > MAX_OUTPUT_SIZE_BYTES) {
    return output.slice(0, MAX_OUTPUT_SIZE_BYTES) + '\n... [Output truncated: exceeded 64 KB limit]';
  }
  return output;
};

/**
 * Maps Judge0 CE execution status IDs and diagnostics cleanly to application verdicts.
 */
const mapJudge0Status = (statusId, description = '', extraMessage = '') => {
  const combinedText = `${description || ''} ${extraMessage || ''}`.toLowerCase();

  if (statusId === 1 || statusId === 2) {
    return 'Processing';
  }
  if (statusId === 3) {
    return 'Accepted';
  }
  if (statusId === 4) {
    return 'Wrong Answer';
  }
  if (statusId === 5) {
    return 'Time Limit Exceeded';
  }
  if (statusId === 6) {
    return 'Compilation Error';
  }
  if (statusId === 13) {
    return 'Internal Error';
  }
  if (combinedText.includes('memory')) {
    return 'Memory Limit Exceeded';
  }
  if ([7, 8, 9, 10, 11, 12, 14].includes(statusId)) {
    return 'Runtime Error';
  }
  return 'Runtime Error';
};

/**
 * Polls Judge0 asynchronously while a submission stays In Queue (1) or Processing (2)
 * up to POLL_DEADLINE_MS. Never classifies unfinished states as Runtime Error.
 */
const pollSubmissionResult = async (baseUrl, token, initialResult) => {
  let finalResult = initialResult;
  const deadline = Date.now() + POLL_DEADLINE_MS;

  while (
    finalResult &&
    finalResult.status &&
    (finalResult.status.id === 1 || finalResult.status.id === 2) &&
    Date.now() < deadline
  ) {
    await new Promise((r) => setTimeout(r, POLL_INTERVAL_MS));

    const remainingMs = deadline - Date.now();
    if (remainingMs <= 0) break;

    const pollController = new AbortController();
    const pollTimeout = setTimeout(() => pollController.abort(), Math.min(4000, remainingMs + 500));

    try {
      const pollRes = await fetch(`${baseUrl}/submissions/${encodeURIComponent(token)}?base64_encoded=true`, {
        method: 'GET',
        headers: getHeaders(),
        signal: pollController.signal
      });
      clearTimeout(pollTimeout);

      if (pollRes.ok) {
        finalResult = await pollRes.json();
        if (finalResult.status && finalResult.status.id > 2) {
          return { completed: true, result: finalResult };
        }
      } else if (pollRes.status >= 500) {
        return { completed: false, timedOut: false, statusError: pollRes.status };
      }
    } catch {
      clearTimeout(pollTimeout);
      if (Date.now() >= deadline) {
        return { completed: false, timedOut: true };
      }
    }
  }

  if (finalResult && finalResult.status && finalResult.status.id > 2) {
    return { completed: true, result: finalResult };
  }

  return { completed: false, timedOut: true };
};

/**
 * Executes code against a single test case using the isolated Judge0 engine.
 *
 * @param {object} params
 * @param {string} params.language - 'c' | 'cpp' | 'java' | 'python'
 * @param {string} params.sourceCode - Student source code
 * @param {string} [params.stdin=''] - Test case input string (capped at 64 KB)
 * @param {string} [params.expectedOutput=''] - Expected output string for comparison
 * @param {boolean} [params.isHidden=false] - True if this is a hidden evaluation case
 * @returns {Promise<object>}
 */
const executeSingleCase = async ({ language, sourceCode, stdin = '', expectedOutput = '', isHidden = false }) => {
  // 1. Mandatory Fail-Closed Guard: Ensure Judge0 is configured
  if (!isConfigured()) {
    return {
      success: false,
      isServiceUnavailable: true,
      error: 'Code execution service is currently unavailable. Please try again shortly.'
    };
  }

  // 2. Validate language
  const normalizedLang = (language || '').toLowerCase().trim();
  if (!DEFAULT_LANGUAGE_IDS[normalizedLang]) {
    return {
      success: false,
      isValidationError: true,
      error: `Unsupported programming language: '${language}'. Supported: c, cpp, java, python`
    };
  }

  // 3. Validate source code presence and size limit (64 KB)
  if (!sourceCode || typeof sourceCode !== 'string' || sourceCode.trim().length === 0) {
    return {
      success: false,
      isValidationError: true,
      error: 'Source code cannot be empty'
    };
  }

  if (Buffer.byteLength(sourceCode, 'utf8') > MAX_CODE_SIZE_BYTES) {
    return {
      success: false,
      isValidationError: true,
      error: 'Source code exceeds maximum allowed size (64 KB)'
    };
  }

  // 4. Validate stdin type and explicit byte-size limit (64 KB)
  const resolvedStdin = stdin === undefined || stdin === null ? '' : stdin;
  if (typeof resolvedStdin !== 'string') {
    return {
      success: false,
      isValidationError: true,
      error: 'Standard input (stdin) must be a string'
    };
  }

  if (Buffer.byteLength(resolvedStdin, 'utf8') > MAX_STDIN_SIZE_BYTES) {
    return {
      success: false,
      isValidationError: true,
      error: 'Standard input (stdin) exceeds maximum allowed size (64 KB)'
    };
  }

  try {
    const languageId = await getLanguageId(normalizedLang);
    const limits = getExecutionLimits(normalizedLang);

    const payload = {
      source_code: toBase64(sourceCode),
      language_id: languageId,
      stdin: toBase64(resolvedStdin),
      ...limits
    };

    if (typeof expectedOutput === 'string' && expectedOutput.length > 0) {
      payload.expected_output = toBase64(expectedOutput.trim());
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), NETWORK_TIMEOUT_MS);

    const baseUrl = getBaseUrl();
    const submitUrl = `${baseUrl}/submissions?base64_encoded=true&wait=true`;

    const response = await fetch(submitUrl, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const safeErrMsg =
        response.status === 401 || response.status === 403
          ? 'Code execution sandbox authentication failed. Please verify backend configuration.'
          : `Execution sandbox is currently unavailable (status ${response.status}).`;
      return {
        success: false,
        isServiceUnavailable: true,
        error: safeErrMsg
      };
    }

    const initialResult = await response.json();
    let finalResult = initialResult;

    // If still In Queue (1) or Processing (2), poll asynchronously up to POLL_DEADLINE_MS
    if (finalResult && finalResult.status && (finalResult.status.id === 1 || finalResult.status.id === 2)) {
      if (!finalResult.token) {
        return {
          success: false,
          isServiceUnavailable: true,
          error: 'Code execution timed out before receiving a completion status.'
        };
      }

      const pollOutcome = await pollSubmissionResult(baseUrl, finalResult.token, finalResult);
      if (!pollOutcome.completed) {
        return {
          success: false,
          isServiceUnavailable: true,
          error: 'Code execution service timed out while processing in sandbox. Please try again shortly.'
        };
      }
      finalResult = pollOutcome.result;
    }

    if (!finalResult || !finalResult.status || typeof finalResult.status.id !== 'number') {
      return {
        success: false,
        isServiceUnavailable: true,
        error: 'Code execution sandbox returned an incomplete response.'
      };
    }

    const statusId = finalResult.status.id;
    const statusDesc = finalResult.status.description || '';
    const extraMsg = fromBase64(finalResult.message) || finalResult.message || '';
    let verdict = mapJudge0Status(statusId, statusDesc, extraMsg);

    // Internal Judge0 sandbox failures (status 13) must fail safely as 503 instead of misgrading user code
    if (verdict === 'Internal Error') {
      return {
        success: false,
        isServiceUnavailable: true,
        error: 'Code execution sandbox encountered an internal error. Please try again shortly.'
      };
    }

    const executionTimeMs = finalResult.time ? Math.round(parseFloat(finalResult.time) * 1000) : 0;
    const compileOutput = sanitizeOutput(fromBase64(finalResult.compile_output));
    const stdout = sanitizeOutput(fromBase64(finalResult.stdout));
    const stderr = sanitizeOutput(fromBase64(finalResult.stderr));

    // Detect cgroup v2 / runtime OOM kills (Judge0 reports cgroup SIGKILL as status 11 "Exited with error status 137" at memory == memory_limit)
    const reportedMemKb = Number(finalResult.memory) || 0;
    const hasOomKillSignal =
      (reportedMemKb >= limits.memory_limit && (statusId === 9 || /status 137|\bKilled\b/i.test(`${extraMsg} ${stderr}`))) ||
      /\b(MemoryError|java\.lang\.OutOfMemoryError|std::bad_alloc)\b/.test(stderr);
    if (verdict === 'Runtime Error' && hasOomKillSignal) {
      verdict = 'Memory Limit Exceeded';
    }

    // Evaluate correctness if expectedOutput is provided
    let isPassed = verdict === 'Accepted';
    if (
      typeof expectedOutput === 'string' &&
      expectedOutput.length > 0 &&
      verdict !== 'Compilation Error' &&
      verdict !== 'Time Limit Exceeded' &&
      verdict !== 'Memory Limit Exceeded' &&
      verdict !== 'Runtime Error'
    ) {
      const normalizedActual = stdout.replace(/\r\n/g, '\n').trim();
      const normalizedExpected = expectedOutput.replace(/\r\n/g, '\n').trim();
      isPassed = normalizedActual === normalizedExpected;
    }

    const finalStatus = isPassed ? 'Accepted' : (verdict === 'Accepted' ? 'Wrong Answer' : verdict);

    // SECURITY ENFORCEMENT: Never expose hidden test case input, expected output, or stdout
    if (isHidden) {
      return {
        success: true,
        status: finalStatus,
        passed: isPassed,
        executionTimeMs,
        compileOutput: finalStatus === 'Compilation Error' ? compileOutput : null
      };
    }

    // Public / Sample test case execution
    return {
      success: true,
      status: finalStatus,
      passed: isPassed,
      stdout,
      stderr,
      compileOutput,
      executionTimeMs
    };
  } catch {
    return {
      success: false,
      isServiceUnavailable: true,
      error: 'Code execution service is unreachable or timed out. Execution aborted safely.'
    };
  }
};

/**
 * Evaluates student code against an array of test cases.
 * Stops immediately on service failures or compilation errors.
 */
const evaluateTestCases = async ({ language, sourceCode, testCases, isHidden = true }) => {
  if (!Array.isArray(testCases) || testCases.length === 0) {
    return {
      success: false,
      isValidationError: true,
      error: 'No test cases provided for evaluation'
    };
  }

  let passedTestCases = 0;
  let maxTimeMs = 0;
  let overallStatus = 'Accepted';
  let compileDiagnostic = null;

  for (let i = 0; i < testCases.length; i++) {
    const tc = testCases[i];
    const caseResult = await executeSingleCase({
      language,
      sourceCode,
      stdin: tc.input || '',
      expectedOutput: tc.expectedOutput || tc.output || '',
      isHidden
    });

    if (!caseResult.success) {
      return caseResult;
    }

    if (caseResult.executionTimeMs > maxTimeMs) {
      maxTimeMs = caseResult.executionTimeMs;
    }

    if (caseResult.compileOutput) {
      compileDiagnostic = caseResult.compileOutput;
    }

    if (caseResult.passed) {
      passedTestCases++;
    } else {
      overallStatus = caseResult.status;
      if (caseResult.status === 'Compilation Error') {
        break;
      }
    }
  }

  return {
    success: true,
    status: overallStatus,
    totalTestCases: testCases.length,
    passedTestCases,
    executionTimeMs: maxTimeMs,
    compileOutput: compileDiagnostic
  };
};

module.exports = {
  MAX_CODE_SIZE_BYTES,
  MAX_STDIN_SIZE_BYTES,
  MAX_OUTPUT_SIZE_BYTES,
  POLL_INTERVAL_MS,
  POLL_DEADLINE_MS,
  DEFAULT_LANGUAGE_IDS,
  clearLanguageCache,
  resolveLanguageMap,
  mapJudge0Status,
  isConfigured,
  getStatus,
  getHeaders,
  getLanguageId,
  getExecutionLimits,
  executeSingleCase,
  evaluateTestCases
};
