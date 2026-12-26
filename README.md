<div align="center">

<a href="https://github.com/theakashdv/stowpost">
  <img src="public/brand/logos/logo-transparent.png" alt="STOWPOST Segmented S Monogram" width="180"/>
</a>

<h1>STOWPOST</h1>

<p>
  <strong>Self-Hosted Storage, Media Delivery &amp; Static Web Hosting Infrastructure · Virtual Console V5.0 · 20 MCP Tools · Unified Storage Pools · S3 Subset · WebDAV · TUS v1.0.0</strong><br/>
  Maintained by <a href="https://github.com/theakashdv"><strong>Akash DV</strong></a> · Built with OriginSpark-Verified Hardware Identity, FastAPI, React 19, TypeScript, SQLite/PostgreSQL, FFmpeg &amp; Optional Telethon MTProto
</p>

<p>
  <a href="https://github.com/theakashdv/stowpost/releases/tag/v2.2.0"><img src="https://img.shields.io/badge/version-2.2.0-C43B10.svg?style=for-the-badge" alt="Version 2.2.0"/></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0--only-12100F.svg?style=for-the-badge" alt="GPL-3.0-only License"/></a>
  <a href="compose.yaml"><img src="https://img.shields.io/badge/deploy-Local%20%7C%20Docker%20%7C%20K8s-FF480E.svg?style=for-the-badge" alt="Deployment Modes"/></a>
  <a href="https://github.com/theakashdv/stowpost/stargazers"><img src="https://img.shields.io/github/stars/theakashdv/stowpost?style=for-the-badge&color=F59E0B" alt="GitHub Stars"/></a>
  <a href="https://github.com/theakashdv/stowpost/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/theakashdv/stowpost/ci.yml?branch=main&style=for-the-badge&label=CI" alt="CI"/></a>
</p>

<p>
  <a href="#how-to-download--install">Download &amp; Install</a> ·
  <a href="#how-to-connect-clients-sdks--mcp">Connect Clients &amp; SDKs</a> ·
  <a href="#brand-identity--console-v50-showcase">Brand &amp; Console Showcase</a> ·
  <a href="#architecture--interactive-flows">Architecture &amp; Flows</a> ·
  <a href="#storage-engine-pools--telegram-adapter">Storage &amp; Telegram</a> ·
  <a href="#rest-api-s3-webdav--20-mcp-tools">API &amp; 20 MCP Tools</a> ·
  <a href="docs/brand/BRAND_SYSTEM.md">Brand System</a> ·
  <a href="public/brand/guidelines/brand-guidelines.pdf">Brand Guidelines PDF</a>
</p>

</div>

---

## Visual Overview & Brand Hero

<div align="center">
  <img src="public/brand/banners/hero-banner-desktop.webp" alt="STOWPOST Modular Hardware Identity Hero Banner" width="100%"/>
</div>

> **Repository:** [github.com/theakashdv/stowpost](https://github.com/theakashdv/stowpost) · **Release:** [`v2.2.0`](https://github.com/theakashdv/stowpost/releases/tag/v2.2.0) · **Brand Pack ZIP:** [`stowpost-brand-assets.zip`](stowpost-brand-assets.zip) (`84` QA-verified public deliverables) · **Design Tokens:** [`design-tokens.json`](public/brand/guidelines/design-tokens.json) · **Upstream Heritage:** [`caamer20/Telegram-Drive`](https://github.com/caamer20/Telegram-Drive) (`GPL-3.0-only`, see [`NOTICE`](NOTICE))

---

## Open-Source Engineering Principles & Core Guarantees

STOWPOST is built as general-purpose, independently operable storage and web hosting infrastructure without lock-in or artificial paywalls:

- **Zero Mandatory Subscriptions or Control Planes**: Operates 100% locally on personal hardware, VPS, Docker, or Kubernetes with no external license server, hidden telemetry, mandatory account creation, or feature gates.
- **Provider-Independent Storage Core**: Runs out of the box with local atomic filesystem storage and SQLite (`WAL + FTS5`). S3-compatible object storage, Cloudflare R2, WebDAV, and Telegram MTProto are optional connectors—STOWPOST stays operational even when optional remote providers are offline or disabled.
- **Data Integrity & Origin Isolation**: Supports tenant-scoped SHA-256 `content_blobs` deduplication, immutable object versions, TUS v1.0.0 resumable uploads, HTTP Range (`206`/`416`) streaming, zip-slip protection for static site archives, and separate origin enforcement for hosted user sites vs. the console.
- **Honest Verification & Constraints**: Real host metrics and explicit `null`/unavailable reporting (never fabricated storage capacity for channels/buckets that lack upstream quotas), `2,000,000,000`-byte per-object ceiling and `FLOOD_WAIT` cooldown enforcement for Telegram, and isolated automated tests across API, S3/WebDAV, CLI/SDKs, and Chromium Playwright E2E.

---

## Capabilities at a Glance

| Capability Area | Implemented Subsystems | Key Routes & Primitives |
| --- | --- | --- |
| **Virtual Console V5.0** | Workspace, Desktop (`react-rnd` window manager) & Focus modes; Light/Dark industrial theme; Command Palette (`Ctrl/Cmd+K`); Virtualized Explorer; xterm.js Terminal; Monaco Editor; Resource Monitor; Live SSE | `apps/console/`, `/v1/console/*`, `/v1/events/stream`, `GET /v1/metrics/system` |
| **Storage Fabric & Pools** | Multi-provider `StorageProvider` contract (`Local`, `S3/R2 SigV4`, optional `Telegram MTProto`); `PRIMARY`/`MEDIA`/`ARCHIVE`/`TEMP`/`RECOVERY` pools; deterministic placement scoring; streaming provider migration | `/v1/providers`, `/v1/buckets`, `/v1/pools`, `/v1/objects/{id}/migrate` |
| **Resumable Transfers & Sync** | TUS v1.0.0 resumable uploads with offset recovery & worker lease coordination; legacy chunked multipart uploads; 3-tree Folder Sync with conflict strategies & mass-deletion guards | `/v1/tus`, `/v1/uploads/multipart`, `/v1/sync/*` |
| **S3 Subset & WebDAV** | Documented S3 XML/REST interoperability subset (`PUT/GET/HEAD/DELETE/COPY/ListObjectsV2/Multipart`) and authenticated WebDAV server (`PROPFIND/GET/PUT/DELETE/MKCOL/MOVE/COPY`) | `/s3/*`, `/dav/*` |
| **Digital Asset Management** | Static, smart, and expiring shared collections; color tags; saved searches; duplicate finder; ZIP batch export; SQLite FTS5 operators (`type:`, `size:`, `modified:`, `tag:`, `provider:`, `mime:`, `class:`, `ext:`, `sha:`, `is:duplicate`, `is:shared`, `expires:`) | `/v1/collections`, `/v1/search`, `/v1/batch`, `/v1/shares` |
| **Media Engine 2.0** | Bounded image transformation presets & negotiation (`/images/{id}`, `/i/{id}/thumbnail\|w/{w}\|preset/{name}`); progressive HTTP Range video (`206`/`416`) & ETag/If-Range; FFmpeg non-upscaling HLS (`360p`–`2160p`) | `/images/*`, `/i/*`, `/videos/*` |
| **STOWPOST Sites & Recovery** | Static site ZIP/directory deployment with immutable release IDs, instant rollback, SPA fallback & DNS TXT custom domain verification; workspace portable export/import & verified backup archives | `/v1/sites/*`, `/v1/domains/*`, `/v1/portability/*`, `/v1/backups/*` |
| **Automation, Plugins & MCP** | Declarative event workflows with SSRF IP-pinning & loop protection; permission-gated plugin loader (`plugins/reference_webhook`); JSON-RPC 2.0 MCP server with 20 scoped tools | `/v1/workflows/*`, `/v1/plugins/*`, `/v1/mcp`, `stowpost mcp` |

---

## How to Download & Install

### Option 1 · Local Development & Standalone Server (Mode A — SQLite + Local Storage)

```bash
# Clone the repository:
git clone https://github.com/theakashdv/stowpost.git
cd stowpost

# Create Python virtual environment (Python >= 3.11 required):
python -m venv .venv

# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS / Linux:
# source .venv/bin/activate

# Install backend dependencies (includes FastAPI, Pillow, PyYAML, Telethon, pytest):
pip install -r requirements.txt

# Install and build the STOWPOST Console V5.0 React/TypeScript UI:
npm --prefix apps/console install
npm --prefix apps/console run build

# Start STOWPOST (serves API + Console on http://127.0.0.1:8080):
python -m server.api.main
```

Open **`http://127.0.0.1:8080`** in your browser to complete initial administrator setup, or verify health with `python -m apps.cli.main doctor --json`.

### Option 2 · Docker Compose Stack (Mode B / C — API, Worker, Caddy, PostgreSQL, Valkey)

```bash
cp .env.example .env

# Mode B: API + dedicated background worker:
docker compose up -d --build

# Include Caddy reverse proxy:
docker compose --profile proxy up -d --build

# Include PostgreSQL 17 + Valkey 8 services:
docker compose --profile proxy --profile enterprise up -d --build
```

### Option 3 · Complete `stowpost` CLI Command Reference

Installed console entry points in [`pyproject.toml`](pyproject.toml): `stowpost` ([`apps/cli/main.py`](apps/cli/main.py)), `stowpost-server` ([`server/api/main.py`](server/api/main.py)), and `stowpost-worker` ([`server/workers/runner.py`](server/workers/runner.py)).

<details>
<summary><strong>Expand all <code>stowpost</code> CLI Subcommands &amp; Test Suite Commands</strong></summary>

```bash
# Global flags: [--url URL] [--api-key KEY] [--json]
stowpost status                                          # Check GET /v1/health
stowpost doctor                                          # Verify disk, SQLite integrity, FFmpeg & API health
python -m server.mcp.server                               # Start JSON-RPC 2.0 MCP server over stdio

stowpost init --email admin@example.org --password ...   # Initial admin & workspace setup
stowpost search "type:image size:>1KB"                    # Run FTS5 operator search

stowpost pool list                                       # List storage pools
stowpost pool create --name media-pool --storage-class HOT
stowpost storage list                                    # List configured providers
stowpost storage test <provider_id>                      # Run provider health probe

stowpost bucket list                                     # List buckets
stowpost bucket create --project-id <id> --name assets --visibility private

stowpost upload ./banner.png --bucket-id <id> [--key images/banner.png] [--ttl 3600]
stowpost download <object_id> ./out.png [--sha256 <expected_hex>]
stowpost share <object_id> --ttl 900                     # Generate expiring share link

stowpost site create --project-id <id> --slug docs --name "Docs Site"
stowpost deploy <site_id> ./dist                         # Zip directory or upload .zip site bundle
stowpost rollback <site_id> <deployment_id>              # Instant rollback to immutable release

stowpost backup                                          # Create verified backup snapshot
stowpost restore <archive_path> <target_dir>             # Verify & restore into isolated directory
```

```bash
# Run full backend compatibility, integration, CLI/SDK, and acceptance tests:
pytest tests -v

# Run local throughput benchmark smoke test:
python tests/performance/benchmark_local.py

# Run Chromium Playwright V5 Console E2E test suite (against running server on :18080):
node tests/e2e/playwright_v5_acceptance.mjs
```

</details>

---

## How to Connect (Clients, SDKs & MCP)

<details open>
<summary><strong>1. Model Context Protocol (MCP) — Claude Code, Antigravity IDE, Cursor &amp; VS Code</strong></summary>

STOWPOST exposes **20 scoped MCP tools** via stdio (`python -m server.mcp.server`) and HTTP (`POST /v1/mcp`). Supply an API key with `STOWPOST_API_KEY` or `Authorization: Bearer <key>`.

```json
{
  "mcpServers": {
    "stowpost": {
      "command": "python",
      "args": ["-m", "server.mcp.server"],
      "env": {
        "STOWPOST_DATA_DIR": "./stowpost_data",
        "STOWPOST_API_KEY": "stw_your_scoped_api_key"
      }
    }
  }
}
```

</details>

<details>
<summary><strong>2. Python SDK (<code>packages/sdk-python</code>)</strong></summary>

```python
from stowpost_sdk import StowpostClient

with StowpostClient.from_env() as client:  # reads STOWPOST_URL & STOWPOST_API_KEY / STOWPOST_TOKEN
    proj = client.create_project("Website Assets", "web-assets")
    bucket = client.create_bucket(proj["id"], "media", visibility="private")
    obj = client.upload_bytes(bucket["id"], "hero.png", open("hero.png", "rb").read(), "image/png")
    signed = client.signed_url(obj["id"], expires_in_seconds=900)
    print(obj["id"], signed["image_url"])
```

</details>

<details>
<summary><strong>3. TypeScript / JavaScript SDK (<code>packages/sdk-js</code>)</strong></summary>

```ts
import { StowpostClient } from '@stowpost/sdk';

const storage = new StowpostClient({
  baseUrl: process.env.STOWPOST_URL ?? 'http://127.0.0.1:8080',
  apiKey: process.env.STOWPOST_API_KEY,
});

const asset = await storage.uploadBlob('bucket-id', 'images/banner.webp', fileBlob);
const link = await storage.signedUrl(String(asset.id), 900);
console.log(asset.id, link.image_url);
```

</details>

<details>
<summary><strong>4. S3-Compatible Clients (boto3 / rclone / AWS SDK) &amp; WebDAV</strong></summary>

- **S3 Endpoint**: `http://127.0.0.1:8080/s3` (path-style addressing, AWS Signature V4 auth & bearer/API-key auth). See [`docs/STORAGE_PROVIDERS.md`](docs/STORAGE_PROVIDERS.md) for the exact supported S3 operation matrix.
- **WebDAV Endpoint**: `http://127.0.0.1:8080/dav` (HTTP Basic / API-key authenticated filesystem mounting across Windows Explorer, macOS Finder, Cyberduck, and rclone).

</details>

---

## Architecture & Interactive Flows

```mermaid
flowchart TD
  subgraph Clients["Clients & Protocol Surfaces"]
    UI["STOWPOST Console V5.0<br/>React 19 · TypeScript · xterm · Monaco"]
    SDK["CLI, Python SDK &amp; JS SDK<br/>apps/cli · packages/sdk-*"]
    PROTO["S3 Subset (/s3) · WebDAV (/dav)<br/>TUS v1.0.0 (/v1/tus) · MCP (/v1/mcp)"]
  end

  subgraph Core["Modular Monolith Core (FastAPI + Worker Leases)"]
    API["Versioned REST API (/v1) &amp; V5 Console API<br/>RBAC · Scoped API Keys · Audit Events · SSE Bus"]
    GW["Delivery Gateway (/images, /i, /videos, /s, /sites)<br/>Range 206/416 · ETag/If-Range · Separate Site Origins"]
    ENG["Core Engines<br/>StorageService · PlacementEngine · TusService<br/>SearchService (FTS5) · Media Engine · WorkflowEngine"]
    WRK["Background Job Worker<br/>Lease Recovery · GC · Replication · Backups"]
  end

  subgraph Adapters["Pluggable Storage Providers & Data Layer"]
    DB["SQLite (WAL + FTS5) / PostgreSQL<br/>content_blobs · object_locations · tus_uploads"]
    LOC["Local Filesystem<br/>Atomic fsync Staging"]
    S3R2["S3-Compatible &amp; R2<br/>SigV4 Multipart"]
    TG["Optional Telegram MTProto<br/>OTP/2FA Auth · TDENC2/TDMP1"]
  end

  UI & SDK & PROTO --> API & GW
  API & GW --> ENG
  ENG --> WRK
  ENG & WRK --> DB & LOC & S3R2 & TG
```

---

## Storage Engine, Pools & Telegram Adapter

```mermaid
flowchart LR
  UP["Upload / TUS Chunk / Sync"] --> POL["Storage Class &amp; Bucket Policy<br/>HOT · WARM · COLD · TEMP · PRIVATE · BACKUP"]
  POL --> PLACE["Deterministic Pool Placement<br/>Weight · Priority · Latency · Free Capacity"]
  PLACE --> DEDUP["Tenant-Scoped Dedup &amp; Versioning<br/>Workspace-Isolated SHA-256 content_blobs"]
  DEDUP --> REP["Active Physical Replicas<br/>Local Atomic · S3/R2 · Telegram MTProto"]
  REP --> MIG["Zero-ID-Change Migration<br/>Stream · Verify SHA-256 · Flip Primary"]
```

### Interactive Telegram MTProto Archive Connector (`Optional`)

STOWPOST includes a first-class, server-side Telethon MTProto adapter ([`providers/telegram/provider.py`](providers/telegram/provider.py) & [`providers/telegram/auth.py`](providers/telegram/auth.py)) that stays strictly optional and encrypted via `SecretBox`:

1. **Interactive OTP / 2FA & Channel Picker**: In **Storage Providers → Telegram MTProto**, enter your `api_id`, `api_hash` (from `my.telegram.org/apps`), and international phone (`+...`) → verify the Telegram login code (and 2FA cloud password if enabled) → select **Saved Messages (`me`)** or any owned/joined channel or group (such as a `test1 [TD]` `#-100...` peer).
2. **Server-Side Secret Sealing**: `api_hash` and the resulting Telethon `StringSession` remain exclusively server-side (Fernet-encrypted inside `storage_providers.encrypted_secrets`), never written to browser storage or exposed through public API responses.
3. **Bucket Binding & One-Click Sync**: Create buckets targeting Telegram directly or switch an existing bucket's default provider with **Set Default + Sync Objects** (`PATCH /v1/buckets/{id}` + `POST /v1/buckets/{id}/migrate`) while keeping stable logical object IDs.
4. **Protocol & Platform Boundaries**: Enforces the `2,000,000,000`-byte per-object cap, `FLOOD_WAIT` cooldown backoff, `TDENC2` / `TDMP1` compatibility tests, and disables unauthenticated public serving by default (`allow_telegram_public_serving = false`).

---

## Brand Identity & Console V5.0 Showcase

Crafted and verified with **OriginSpark-MCP** (`brand-studio` &amp; `quality-studio`) — **84/84 public deliverables passed** (`0` SVG purity/XSS findings, `0` byte-budget violations, WCAG 2.2 AA `17.64:1` light &amp; `16.6:1` dark contrast). See [**`docs/brand/BRAND_SYSTEM.md`**](docs/brand/BRAND_SYSTEM.md).

| Logos &amp; Hardware Plate Icons QA Sheet | Responsive Hardware Banners QA Sheet |
| :---: | :---: |
| ![Logos and Hardware Plate Icons QA](brand-source/previews/logos-and-icons-contact-sheet.png) | ![Hardware Banners QA Sheet](brand-source/previews/banners-contact-sheet.png) |

Rendered Virtual Console V5.0 interfaces captured by automated headless Chrome acceptance testing ([`tests/e2e/playwright_v5_acceptance.mjs`](tests/e2e/playwright_v5_acceptance.mjs)):

| Workspace Mode (Resizable IDE Layout) | Desktop Mode (Draggable Dual Explorer) |
| :---: | :---: |
| ![Workspace Mode](docs/console/screenshots/01-workspace-mode.png) | ![Desktop Dual Explorer](docs/console/screenshots/02-desktop-dual-explorer.png) |

| Virtual Terminal (`xterm.js`) & Explorer | Command Palette (`Ctrl/Cmd+K`) |
| :---: | :---: |
| ![Terminal and Explorer](docs/console/screenshots/03-terminal-and-explorer.png) | ![Command Palette](docs/console/screenshots/04-command-palette.png) |

| Mobile Responsive Adaptive Shell (`390×844`) | Hardware Obsidian Dark Theme |
| :---: | :---: |
| ![Mobile Responsive](docs/console/screenshots/05-mobile-responsive.png) | ![Dark Theme](docs/console/screenshots/06-dark-theme.png) |

---

## REST API, S3, WebDAV & 20 MCP Tools

<details open>
<summary><strong>20 Scoped MCP Tools (<code>server/mcp/server.py</code>)</strong></summary>

| Domain | Registered MCP Tool Names |
| --- | --- |
| **Projects, Buckets & Objects (9)** | `stowpost_list_projects`, `stowpost_list_buckets`, `stowpost_list_files`, `stowpost_get_metadata`, `stowpost_upload_file`, `stowpost_download_file`, `stowpost_create_bucket`, `stowpost_create_signed_url`, `stowpost_create_temporary_file` |
| **Search, Health & Versions (5)** | `stowpost_search_files`, `stowpost_get_storage_usage`, `stowpost_get_provider_health`, `stowpost_list_versions`, `stowpost_restore_version` |
| **Sites, Jobs & Configuration (6)** | `stowpost_create_site`, `stowpost_preview_deployment`, `stowpost_deploy_site`, `stowpost_get_build_logs`, `stowpost_get_job_status`, `stowpost_validate_configuration` |

</details>

<details>
<summary><strong>Core HTTP Endpoints (<code>server/api/</code>, <code>server/gateway/</code>)</strong></summary>

| Surface | Key Routes |
| --- | --- |
| **Auth & Admin** | `POST /v1/auth/setup`, `POST /v1/auth/login`, `GET /v1/me`, `POST /v1/api-keys`, `GET /v1/health` |
| **Providers & Telegram Auth** | `GET/POST/PATCH/DELETE /v1/providers`, `POST /v1/providers/{id}/test`, `POST /v1/providers/telegram/auth/{start\|verify}`, `GET /v1/providers/{id}/telegram/channels` |
| **Buckets & Objects** | `GET/POST/PATCH /v1/buckets`, `POST /v1/buckets/{id}/migrate`, `GET/POST /v1/objects`, `POST /v1/tus`, `GET /v1/objects/{id}/download`, `POST /v1/objects/{id}/migrate`, `POST /v1/temp` |
| **DAM, Pools & Automation** | `GET/POST /v1/pools`, `GET /v1/search`, `GET/POST /v1/collections`, `POST /v1/batch`, `GET/POST /v1/workflows`, `GET/POST /v1/plugins`, `GET/POST /v1/portability/*` |
| **Media & Static Hosting** | `GET /images/{id}`, `GET /i/{id}/thumbnail\|w/{w}\|preset/{name}`, `GET /videos/{id}/hls/master.m3u8`, `POST /v1/sites`, `POST /v1/sites/{id}/deployments`, `POST /v1/domains` |
| **Console V5 & Telemetry** | `POST /v1/terminal/execute`, `GET /v1/events/stream` (SSE), `GET /v1/metrics/system`, `GET/PUT /v1/console/preferences`, `GET/POST /v1/workspaces`, `GET /metrics` |

</details>

---

## Repository Structure

```text
stowpost/
├── apps/
│   ├── console/           # STOWPOST Console V5.0 (React 19, TypeScript, Vite, TanStack, Monaco, xterm)
│   └── cli/               # `stowpost` CLI entrypoint (`status`, `doctor`, `upload`, `deploy`, `mcp`)
├── server/
│   ├── api/               # FastAPI v1, v2, V5 Console, TUS v1.0.0, S3 subset & WebDAV routers
│   ├── gateway/           # Media image transform, HTTP Range/HLS video, share & site delivery gateway
│   ├── mcp/               # JSON-RPC 2.0 MCP server (20 bounded tools over stdio & HTTP)
│   └── workers/           # Database-leased background worker (GC, video, backups, workflows)
├── core/
│   ├── storage/           # Logical objects, buckets, versioning, pools, dedup & streaming migration
│   ├── transfers/         # TUS v1.0.0 resumable uploads with worker lease tracking
│   ├── media/             # Pillow/libvips-safe bounded transforms & FFmpeg/FFprobe HLS pipelines
│   ├── deployments/       # Static site archive validation (zip-slip safe) & immutable releases
│   ├── synchronization/   # 3-tree Folder Sync engine with conflict resolution & mass-delete guard
│   ├── lifecycle/         # Temporary GC, verified backup/restore & workspace portability
│   ├── automation/        # Declarative workflows with SSRF IP-pinning & loop protection
│   ├── search/            # SQLite FTS5 & operator query parser
│   └── events/            # Authenticated workspace SSE event bus
├── providers/             # `local`, `s3` (AWS SigV4 / R2), `telegram` (Telethon MTProto + auth manager)
├── packages/              # `sdk-python` & `sdk-js` (`@stowpost/sdk`)
├── plugins/               # Permission-gated plugin loader + `reference_webhook` example
├── infrastructure/        # Caddyfile reverse proxy, Prometheus scrape config & Kubernetes manifests
├── migrations/            # Ordered SQLite/PostgreSQL schema migrations (`001`–`005`)
├── docs/                  # Architecture ADRs, audit docs, API reference, Console V5 & QA reports
└── tests/                 # Compatibility (`TDENC2`/`TDMP1`), integration, E2E, Playwright & benchmarks
```

---

## Documentation Directory

- [**Installation & Deployment Guide**](docs/INSTALLATION.md) · [**Configuration & Env**](.env.example) · [**Docker Compose**](compose.yaml)
- [**Storage Providers & S3 Compatibility**](docs/STORAGE_PROVIDERS.md) · [**Telegram Setup Guide**](docs/TELEGRAM_SETUP.md)
- [**API Reference**](docs/API_REFERENCE.md) · [**Security Boundaries**](docs/SECURITY.md) · [**Backup & Recovery**](docs/BACKUP_RECOVERY.md)
- [**Console V5 Architecture & Design System**](docs/console/architecture.md) · [**Keyboard Shortcuts**](docs/console/keyboard-shortcuts.md) · [**Known Issues**](docs/console/known-issues.md)
- [**Final Acceptance Report**](docs/FINAL_ACCEPTANCE_REPORT.md) · [**Dependency & License Inventory**](docs/DEPENDENCY_INVENTORY.md) · [**Performance Results**](docs/engineering/performance-results.md)

---

## Author, Contributors & Upstream Attribution

Maintained by [**Akash DV (`theakashdv`)**](https://github.com/theakashdv) [<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" width="16" height="16" alt="LinkedIn"/>](https://www.linkedin.com/in/theakashdv) · Open-Source `GPL-3.0-only` Infrastructure

| Resource | Link | Purpose |
| --- | --- | --- |
| **STOWPOST Repository** | [github.com/theakashdv/stowpost](https://github.com/theakashdv/stowpost) | Source code, releases (`v2.2.0`) &amp; issue tracker |
| **Maintainer GitHub** | [github.com/theakashdv](https://github.com/theakashdv) | Akash DV — principal architect &amp; maintainer |
| **Maintainer LinkedIn** | [linkedin.com/in/theakashdv](https://www.linkedin.com/in/theakashdv) | Profile &amp; engineering updates |
| **Upstream Telegram Drive** | [github.com/caamer20/Telegram-Drive](https://github.com/caamer20/Telegram-Drive) | Upstream `GPL-3.0-only` project (`TDENC2` / `TDMP1` &amp; sync lineage; see [`NOTICE`](NOTICE)) |

---

## License & Notice

- **GNU General Public License v3.0 only (`GPL-3.0-only`)** — See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE) for full copyright and upstream Telegram Drive attribution requirements.

---

## Community

[![Stargazers repo roster for @theakashdv/stowpost](https://reporoster.com/stars/theakashdv/stowpost)](https://github.com/theakashdv/stowpost/stargazers)

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=theakashdv/stowpost&type=date&legend=top-left)](https://www.star-history.com/#theakashdv/stowpost&type=date&legend=top-left)

---

<p align="center">
  <strong>STOWPOST v2.2.0 (Virtual Console V5.0 · FOUNDRY Storage Engine)</strong> · <strong>GPL-3.0-only</strong> · <strong>Local-First &amp; Provider-Independent</strong>
</p>
