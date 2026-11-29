/**
 * Judge0 Code Execution Service
 * Handles isolated code execution strictly through Judge0 CE API.
 * 
 * SECURITY MANDATES:
 * 1. Zero local code execution (no eval, no child_process, no host workers).
 * 2. Fail closed: Returns 503 Service Unavailable if Judge0 is unconfigured or unreachable.
 * 3. Never logs credentials, source code, hidden inputs, or expected outputs.
 * 4. Strictly suppresses hidden test case inputs and outputs from error and return payloads.
 * 5. Enforces hard CPU, memory, wall-time, process count, and output size caps.
 */

const MAX_CODE_SIZE_BYTES = 64 * 1024; // 64 KB
const MAX_OUTPUT_SIZE_BYTES = 64 * 1024; // 64 KB
const NETWORK_TIMEOUT_MS = 10000; // 10 seconds timeout for Judge0 API calls

// Standard Judge0 CE language IDs mapping (GCC 9.2+, OpenJDK 13+, Python 3.8+)
const DEFAULT_LANGUAGE_IDS = {
  c: 50,      // C (GCC 9.2.0)
  cpp: 54,    // C++ (GCC 9.2.0)
  java: 62,   // Java (OpenJDK 13.0.1)
  python: 71  // Python (3.8.1)
};

// In-memory cache for dynamic language verification against Judge0 instance
let verifiedLanguageCache = null;

/**
 * Checks whether Judge0 execution engine is configured via environment variables
 * @returns {boolean}
 */
const isConfigured = () => {
  const url = process.env.JUDGE0_API_URL;
  return typeof url === 'string' && url.trim().length > 0;
};

/**
 * Safely inspects configuration status without leaking keys or endpoints
 * @returns {object}
 */
const getStatus = () => {
  return {
    configured: isConfigured(),
    authKeySet: !!(process.env.JUDGE0_API_KEY && process.env.JUDGE0_API_KEY.trim().length > 0),
    authHostSet: !!(process.env.JUDGE0_API_HOST && process.env.JUDGE0_API_HOST.trim().length > 0)
  };
};

/**
 * Resolves standard Judge0 headers (supports self-hosted and RapidAPI instances)
 * @returns {object}
 */
const getHeaders = () => {
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  };

  if (process.env.JUDGE0_API_KEY && process.env.JUDGE0_API_KEY.trim().length > 0) {
    headers['X-RapidAPI-Key'] = process.env.JUDGE0_API_KEY.trim();
    headers['X-Auth-Token'] = process.env.JUDGE0_API_KEY.trim(); // For native Judge0 auth token
  }

  if (process.env.JUDGE0_API_HOST && process.env.JUDGE0_API_HOST.trim().length > 0) {
    headers['X-RapidAPI-Host'] = process.env.JUDGE0_API_HOST.trim();
  }

  return headers;
};

/**
 * Verifies or discovers the Judge0 language ID for a supported language
 * @param {string} language - 'c' | 'cpp' | 'java' | 'python'
 * @returns {Promise<number>}
 */
const getLanguageId = async (language) => {
  const normalized = (language || '').toLowerCase().trim();
  if (!DEFAULT_LANGUAGE_IDS[normalized]) {
    throw new Error(`Unsupported programming language: '${language}'. Supported: c, cpp, java, python`);
  }

  // If already discovered and cached, return it
  if (verifiedLanguageCache && verifiedLanguageCache[normalized]) {
    return verifiedLanguageCache[normalized];
  }

  // Attempt dynamic verification if Judge0 is configured
  if (isConfigured()) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);

      const baseUrl = process.env.JUDGE0_API_URL.replace(/\/+$/, '');
      const response = await fetch(`${baseUrl}/languages`, {
        method: 'GET',
        headers: getHeaders(),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const languages = await response.json();
        if (Array.isArray(languages)) {
          verifiedLanguageCache = { ...DEFAULT_LANGUAGE_IDS };

          for (const lang of languages) {
            const name = (lang.name || '').toLowerCase();
            if (name.includes('c (gcc') || name.includes('c (clang')) {
              verifiedLanguageCache.c = lang.id;
            } else if (name.includes('c++ (g++') || name.includes('c++ (clang')) {
              verifiedLanguageCache.cpp = lang.id;
            } else if (name.includes('java (openjdk') || name.includes('java')) {
              verifiedLanguageCache.java = lang.id;
            } else if (name.includes('python (3') || name.includes('python 3')) {
              verifiedLanguageCache.python = lang.id;
            }
          }
          return verifiedLanguageCache[normalized];
        }
      }
    } catch {
      // If dynamic discovery fails, safely fallback to standard default ID
    }
  }

  return DEFAULT_LANGUAGE_IDS[normalized];
};

/**
 * Returns strict sandbox execution limits based on the selected language
 * @param {string} language
 * @returns {object}
 */
const getExecutionLimits = (language) => {
  const isJvmOrInterpreted = language === 'java' || language === 'python';
  const isJava = language === 'java';

  return {
    cpu_time_limit: isJvmOrInterpreted ? 3.0 : 2.0,      // 2.0s for C/C++; 3.0s for Java/Python
    cpu_extra_time: 0.5,
    wall_time_limit: 5.0,                               // Hard 5.0s wall-clock kill switch
    memory_limit: isJava ? 256000 : 128000,             // 128 MB (256 MB for Java JVM)
    stack_limit: 64000,                                 // 64 MB stack
    max_processes_and_or_threads: 64,                   // Strict process limit
    max_file_size: 1024,                                // Capped disk writes
    enable_network: false                               // Network completely disabled
  };
};

/**
 * Base64 encode string safely for Judge0 payload
 */
const toBase64 = (str) => {
  if (typeof str !== 'string') return '';
  return Buffer.from(str, 'utf8').toString('base64');
};

/**
 * Base64 decode string safely from Judge0 response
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
 * Truncates output to the maximum allowed safe buffer size (64 KB)
 */
const sanitizeOutput = (output) => {
  if (!output || typeof output !== 'string') return '';
  if (Buffer.byteLength(output, 'utf8') > MAX_OUTPUT_SIZE_BYTES) {
    return output.slice(0, MAX_OUTPUT_SIZE_BYTES) + '\n... [Output truncated: exceeded 64 KB limit]';
  }
  return output;
};

/**
 * Maps Judge0 execution status IDs to application verdicts
 */
const mapJudge0Status = (statusId, description) => {
  switch (statusId) {
    case 3:
      return 'Accepted';
    case 4:
      return 'Wrong Answer';
    case 5:
      return 'Time Limit Exceeded';
    case 6:
      return 'Compilation Error';
    case 7:
    case 8:
    case 9:
    case 10:
    case 11:
    case 12:
      return 'Runtime Error';
    default:
      if (description && description.toLowerCase().includes('memory')) {
        return 'Memory Limit Exceeded';
      }
      return 'Runtime Error';
  }
};

/**
 * Executes code against a single test case using the isolated Judge0 engine.
 * 
 * @param {object} params
 * @param {string} params.language - 'c' | 'cpp' | 'java' | 'python'
 * @param {string} params.sourceCode - Student source code
 * @param {string} params.stdin - Test case input string
 * @param {string} [params.expectedOutput] - Expected output string for comparison
 * @param {boolean} [params.isHidden=false] - True if this is a hidden evaluation case
 * @returns {Promise<object>}
 */
const executeSingleCase = async ({ language, sourceCode, stdin = '', expectedOutput = '', isHidden = false }) => {
  // 1. Mandatory Fail-Closed Guard: Ensure Judge0 is configured
  if (!isConfigured()) {
    return {
      success: false,
      isServiceUnavailable: true,
      error: 'Code execution engine is currently unavailable. Please configure JUDGE0_API_URL in backend/.env'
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

  // 3. Validate source code presence and length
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

  try {
    const languageId = await getLanguageId(normalizedLang);
    const limits = getExecutionLimits(normalizedLang);

    // Prepare Judge0 request payload (strictly Base64 encoded)
    const payload = {
      source_code: toBase64(sourceCode),
      language_id: languageId,
      stdin: toBase64(stdin),
      ...limits
    };

    if (expectedOutput) {
      payload.expected_output = toBase64(expectedOutput.trim());
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), NETWORK_TIMEOUT_MS);

    const baseUrl = process.env.JUDGE0_API_URL.replace(/\/+$/, '');
    const submitUrl = `${baseUrl}/submissions?base64_encoded=true&wait=true`;

    const response = await fetch(submitUrl, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return {
        success: false,
        isServiceUnavailable: true,
        error: `Execution sandbox responded with status ${response.status}. Execution aborted.`
      };
    }

    const result = await response.json();

    // If result is still queued or processing, poll up to 3 times
    let finalResult = result;
    if (finalResult.status && (finalResult.status.id === 1 || finalResult.status.id === 2) && finalResult.token) {
      for (let poll = 0; poll < 3; poll++) {
        await new Promise(r => setTimeout(r, 1000));
        const pollController = new AbortController();
        const pollTimeout = setTimeout(() => pollController.abort(), 4000);

        const pollRes = await fetch(`${baseUrl}/submissions/${finalResult.token}?base64_encoded=true`, {
          method: 'GET',
          headers: getHeaders(),
          signal: pollController.signal
        });
        clearTimeout(pollTimeout);

        if (pollRes.ok) {
          finalResult = await pollRes.json();
          if (finalResult.status && finalResult.status.id > 2) {
            break;
          }
        }
      }
    }

    const statusId = finalResult.status ? finalResult.status.id : 13;
    const statusDesc = finalResult.status ? finalResult.status.description : 'Runtime Error';
    const verdict = mapJudge0Status(statusId, statusDesc);

    const executionTimeMs = finalResult.time ? Math.round(parseFloat(finalResult.time) * 1000) : 0;
    const compileOutput = sanitizeOutput(fromBase64(finalResult.compile_output));
    const stdout = sanitizeOutput(fromBase64(finalResult.stdout));
    const stderr = sanitizeOutput(fromBase64(finalResult.stderr));

    // Evaluate correctness if expectedOutput is provided
    let isPassed = verdict === 'Accepted';
    if (expectedOutput && verdict !== 'Compilation Error' && verdict !== 'Time Limit Exceeded') {
      const normalizedActual = stdout.replace(/\r\n/g, '\n').trim();
      const normalizedExpected = expectedOutput.replace(/\r\n/g, '\n').trim();
      isPassed = normalizedActual === normalizedExpected;
    }

    const finalStatus = isPassed ? 'Accepted' : (verdict === 'Accepted' ? 'Wrong Answer' : verdict);

    // SECURITY ENFORCEMENT: Never expose hidden test case input or expected output
    if (isHidden) {
      return {
        success: true,
        status: finalStatus,
        passed: isPassed,
        executionTimeMs,
        compileOutput: finalStatus === 'Compilation Error' ? compileOutput : null
      };
    }

    // Public / Sample test case execution (can reveal stdout for student debugging)
    return {
      success: true,
      status: finalStatus,
      passed: isPassed,
      stdout,
      stderr,
      compileOutput,
      executionTimeMs
    };
  } catch (err) {
    // Network failures, connection timeouts, or aborts
    return {
      success: false,
      isServiceUnavailable: true,
      error: 'Code execution service is unreachable or timed out. Execution aborted safely.'
    };
  }
};

/**
 * Evaluates student code against an array of test cases.
 * Stops on service failures, compilation errors, or test failures.
 * 
 * @param {object} params
 * @param {string} params.language
 * @param {string} params.sourceCode
 * @param {Array<object>} params.testCases - Array of { input, expectedOutput }
 * @param {boolean} [params.isHidden=true]
 * @returns {Promise<object>}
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

    // If Judge0 is down or fails, immediately return service unavailable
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
      // If code failed compilation, no need to execute subsequent test cases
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
  isConfigured,
  getStatus,
  getLanguageId,
  getExecutionLimits,
  executeSingleCase,
  evaluateTestCases
};
