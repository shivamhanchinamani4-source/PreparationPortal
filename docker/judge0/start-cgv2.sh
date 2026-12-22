#!/bin/bash
set -euo pipefail

# PrepLaunch Judge0 cgroup v2 Delegation Entrypoint Wrapper
# Delegates /sys/fs/cgroup/isolate cleanly inside privileged Judge0 server/worker containers
# (supporting both wait=true synchronous runs in server and wait=false async runs in workers)
# without setting `cgroup: host` and without printing environment secrets.

CGROUP_ROOT="/sys/fs/cgroup"
ISOLATE_CG_ROOT="${CGROUP_ROOT}/isolate"
PROCESS_CG_GROUP="${CGROUP_ROOT}/judge0"

if [[ -f "${CGROUP_ROOT}/cgroup.controllers" ]]; then
  echo "[Judge0 cgroup v2] Preparing cgroup v2 delegation under ${ISOLATE_CG_ROOT}..."

  sudo mkdir -p "${PROCESS_CG_GROUP}" "${ISOLATE_CG_ROOT}" /run/isolate/locks
  sudo chmod 0755 "${PROCESS_CG_GROUP}" "${ISOLATE_CG_ROOT}"

  # Move our own shell ($$) first so all subsequent subshells inherit PROCESS_CG_GROUP
  echo "$$" | sudo tee "${PROCESS_CG_GROUP}/cgroup.procs" >/dev/null 2>&1 || true

  # Move any remaining root-cgroup processes (e.g. cron, PID 1) into sibling subgroup
  # so cgroup v2 allows enabling controllers on root cgroup.subtree_control.
  for _attempt in 1 2 3; do
    remaining=$(cat "${CGROUP_ROOT}/cgroup.procs" 2>/dev/null || true)
    [[ -z "${remaining}" ]] && break
    for pid in ${remaining}; do
      echo "${pid}" | sudo tee "${PROCESS_CG_GROUP}/cgroup.procs" >/dev/null 2>&1 || true
    done
  done

  CONTROLLERS=$(cat "${CGROUP_ROOT}/cgroup.controllers")
  ENABLE_LIST=""
  for ctrl in cpu memory pids; do
    if echo " ${CONTROLLERS} " | grep -q " ${ctrl} "; then
      ENABLE_LIST="${ENABLE_LIST} +${ctrl}"
    fi
  done

  if [[ -n "${ENABLE_LIST}" ]]; then
    echo "${ENABLE_LIST}" | sudo tee "${CGROUP_ROOT}/cgroup.subtree_control" >/dev/null
    echo "${ENABLE_LIST}" | sudo tee "${ISOLATE_CG_ROOT}/cgroup.subtree_control" >/dev/null || true
  fi

  echo "[Judge0 cgroup v2] Active isolate controllers: $(cat "${ISOLATE_CG_ROOT}/cgroup.controllers" 2>/dev/null || echo 'none')"
else
  echo "[Judge0 cgroup v2] Warning: cgroup v2 controllers file not found under ${CGROUP_ROOT}" >&2
fi

if [[ $# -gt 0 ]]; then
  exec "$@"
fi

exec /api/scripts/workers
