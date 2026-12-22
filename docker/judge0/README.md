# Self-Hosted Judge0 CE (v1.13.1) — Windows 11/10 WSL 2 Setup Guide

This directory contains the pinned Docker Compose stack for running **Judge0 CE v1.13.1** locally alongside the PrepLaunch Node.js backend, replacing paid RapidAPI subscriptions.

---

## 1. Prerequisites: Install Docker Desktop for Windows (WSL 2)

Our inspection confirmed Docker Desktop is not currently installed on this machine. Follow these steps in **PowerShell (Run as Administrator)**:

### Step A — Ensure WSL 2 & Virtual Machine Platform are enabled
```powershell
dism.exe /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart
dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart
wsl --set-default-version 2
```
*(If asked to reboot, restart Windows before Step B.)*

### Step B — Install Docker Desktop for Windows
Using `winget` in PowerShell (or download directly from https://docs.docker.com/desktop/install/windows-install/):
```powershell
winget install -e --id Docker.DockerDesktop
```
After installation:
1. Launch **Docker Desktop** from the Start Menu and complete initial setup.
2. In Docker Desktop **Settings → General**, verify **"Use the WSL 2 based engine"** is checked.
3. Verify Docker works in a new PowerShell window:
```powershell
docker --version
docker compose version
```

> **Note on Judge0 `isolate` sandbox & cgroups on Docker Desktop WSL 2:**
> If Judge0 workers log cgroup errors under newer Docker Desktop versions (cgroup v2), ensure `%USERPROFILE%\.wslconfig` includes:
> ```ini
> [wsl2]
> kernelCommandLine = systemd.unified_cgroup_hierarchy=0
> ```
> Then run `wsl --shutdown` in PowerShell and restart Docker Desktop before launching Judge0.

---

## 2. Generate Secure Local `judge0.conf` (Keep Out of Git)

From `c:\Users\shiva\OneDrive\Desktop\student placement`, run these PowerShell commands to copy the template and generate strong random credentials for PostgreSQL, Redis, and Judge0 API `AUTHN_TOKEN`:

```powershell
Copy-Item "docker\judge0\judge0.conf.example" "docker\judge0\judge0.conf"

# Generate 3 cryptographically strong random secrets and inject into docker\judge0\judge0.conf
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
function New-HexSecret([int]$bytesLen) {
  $buf = New-Object byte[] $bytesLen
  $rng.GetBytes($buf)
  return ([BitConverter]::ToString($buf) -replace '-', '').ToLower()
}

$pgPass = New-HexSecret 24
$redisPass = New-HexSecret 24
$authToken = New-HexSecret 32

(Get-Content "docker\judge0\judge0.conf") `
  -replace 'replace_with_strong_random_postgres_password', $pgPass `
  -replace 'replace_with_strong_random_redis_password', $redisPass `
  -replace 'replace_with_strong_random_judge0_auth_token', $authToken |
  Set-Content "docker\judge0\judge0.conf"
```

---

## 3. Start, Inspect, and Stop Judge0 Services (PowerShell)

Run inside `docker\judge0`:

### Start Services (Clean Boot Order)
```powershell
cd "c:\Users\shiva\OneDrive\Desktop\student placement\docker\judge0"
docker compose up -d db redis
docker compose up -d server workers
```

### Check Status & Health
```powershell
docker compose ps
docker compose logs -f --tail=50 server workers
```

### Verify Judge0 API Locally (`127.0.0.1:2358` Only)
```powershell
Invoke-RestMethod -Uri "http://127.0.0.1:2358/about"
Invoke-RestMethod -Uri "http://127.0.0.1:2358/languages" -Headers @{ "X-Auth-Token" = "<your AUTH_TOKEN from judge0.conf>" }
```

### Stop Services (Preserving Persistent Data Volumes)
```powershell
cd "c:\Users\shiva\OneDrive\Desktop\student placement\docker\judge0"
docker compose down
```

*(Never run `docker compose down -v` unless you intentionally want to wipe persistent PostgreSQL & Redis volumes.)*

---

## 4. Custom cgroup v2 Build & Rollback Instructions

This stack builds `preplaunch-judge0-ce:1.13.1-cgv2` from [Dockerfile](file:///c:/Users/shiva/OneDrive/Desktop/student%20placement/docker/judge0/Dockerfile) (`judge0/judge0:1.13.1` + `ioi/isolate` `v2.0` + `/usr/local/bin/start-cgv2.sh` for both `server` and `workers` so both synchronous `wait=true` and async Resque runs operate inside delegated `/sys/fs/cgroup/isolate`) without setting `cgroup: host` or leaking env exports in container logs.

### Rollback Procedure (Zero Volume Deletion)
1. Replace `server` and `workers` in `docker/judge0/docker-compose.yml` back to `image: judge0/judge0:1.13.1` (remove `build:`, remove custom `command:` on `server`, and restore `workers` `command: ["./scripts/workers"]`).
2. Restore PostgreSQL schema/data from `docker/judge0/backups/judge0_pg_pre_deploy_*.sql` into the running `db` container if ever required:
   ```powershell
   Get-Content "docker\judge0\backups\<backup_file>.sql" | docker compose -f "docker\judge0\docker-compose.yml" exec -T db psql -U judge0 -d judge0
   ```
3. Recreate services while preserving `judge0_postgres_data` and `judge0_redis_data`:
   ```powershell
   docker compose -f "docker\judge0\docker-compose.yml" up -d --no-deps --force-recreate server workers
   ```
