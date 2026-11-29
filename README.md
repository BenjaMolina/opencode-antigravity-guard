# Antigravity Guard for OpenCode & Pi

[![npm opencode](https://img.shields.io/npm/v/@benjamolina/opencode-antigravity-guard.svg?label=opencode-antigravity-guard)](https://www.npmjs.com/package/@benjamolina/opencode-antigravity-guard)
[![npm pi](https://img.shields.io/npm/v/@benjamolina/pi-antigravity-guard.svg?label=pi-antigravity-guard)](https://www.npmjs.com/package/@benjamolina/pi-antigravity-guard)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Authenticate **OpenCode** and **Pi** (`gentle-shell` / `@earendil-works/pi-coding-agent`) against **Google Antigravity Hub** via OAuth — sharing one multi-account pool, Strict Quota Guard, and permissive tool/multimodal runtime across both hosts.

## Packages

| Package | Host | Description |
|---------|------|-------------|
| [`@benjamolina/opencode-antigravity-guard`](https://www.npmjs.com/package/@benjamolina/opencode-antigravity-guard) | OpenCode | OpenCode plugin (`fetch()` interceptor, dynamic/static catalog, session recovery, `agy_sdk` API-key backup) |
| [`@benjamolina/pi-antigravity-guard`](packages/pi/README.md) | Pi / Gentle Shell | Pi provider extension (`antigravity-guard`), 17 tool-enabled models, `/antigravity-accounts`, `/antigravity-quota`, `google_search` |
| [`@benjamolina/antigravity-guard-core`](packages/core/README.md) | Shared core | Framework-neutral Antigravity Hub updater, device fingerprints, `AccountStorageV4` + lockfile, Strict Quota Guard, failover, schema cleaner, `SignatureCache` |

## What You Get

- **Gemini 4 (`argon`, `carbon`, `neon`, `hydrogen`), Gemini 3.8 / 3.7 / 3.6 / 3.5 / 3.1, Claude Opus 4.6 / Sonnet 4.6, and GPT-OSS 120B** via Google OAuth
- **Shared Multi-Account Pool** — `antigravity-accounts.json` (`AccountStorageV4` with cross-process lockfile) shared seamlessly between OpenCode and Pi (`hybrid`, `sticky`, and `round-robin` rotation)
- **Strict Quota Guard & Endpoint Failover** — reset-time-locked soft quota protection, `RetryInfo`-aware `429/503/529` backoff, and `daily -> autopush -> prod` endpoint cascade
- **Antigravity Hub Wire Identity** — live Hub version updater, persisted per-account device fingerprints, and `antigravity/hub/<version>` request headers
- **Permissive Tool Loops & Multimodal** — normalizes rich JSON Schemas (`$ref`, `$defs`, `anyOf`/`oneOf`/`allOf`, `const`), supports `image/*` and `application/pdf`, and preserves thinking/tool signatures via `SignatureCache`
- **Google Search Grounding** — web search + URL context grounding (`google_search` tool and `-sonar` routes)
- **Modern Gemini API & Legacy Gemini CLI Fallback (OpenCode)** — optional `GEMINI_API_KEY` / `agy_sdk.cloud_projects` and `gemini-cli` dual-quota routing for supported Gemini 2.5/3.x models
- **Auto-recovery & Plugin compatible** — handles interrupted tool sessions and works alongside other OpenCode/Pi extensions (oh-my-opencode, dcp, gentle-engram, pi-btw, codemode, etc.)

---

<details open>
<summary><b>⚠️ Terms of Service Warning — Read Before Installing</b></summary>

> [!CAUTION]
> Using this plugin (and any proxy for Antigravity) violates Google's Terms of Service. A number of users have reported their Google accounts being **banned** or **shadow-banned** (restricted access without explicit notification).
>
> **By using this plugin, you acknowledge:**
> - This is an unofficial tool not endorsed by Google
> - Your account may be suspended or permanently banned
> - You assume all risks associated with using this plugin
>

</details>

---

## Installation

### OpenCode (`@benjamolina/opencode-antigravity-guard`)

<details open>
<summary><b>For Humans</b></summary>

**Option A: Let an LLM do it**

Paste this into any LLM agent (OpenCode, Pi, Claude Code, Cursor, etc.):

```
Install the @benjamolina/opencode-antigravity-guard plugin and configure Antigravity models in ~/.config/opencode/opencode.json by following: https://raw.githubusercontent.com/BenjaMolina/opencode-antigravity-guard/main/README.md
```

**Option B: Manual setup**

1. **Add the plugin** to `~/.config/opencode/opencode.json` (or `opencode.jsonc`):

   ```json
   {
     "plugin": ["@benjamolina/opencode-antigravity-guard@latest"]
   }
   ```

2. **Login** with your Google account:

   ```bash
   opencode auth login
   ```

3. **Models** — OpenCode loads plugin models dynamically at runtime by default (`model_discovery.enabled: true`). If your OpenCode version requires static provider config, choose one:
   - Run `opencode auth login` → Google → OAuth with Google (Antigravity) → select **"Configure models in opencode.json"**
   - Or manually copy the [full static configuration](#models) below

4. **Use it:**

   ```bash
   opencode run "Hello" --model=google/antigravity-gemini-4-carbon --variant=high
   ```

</details>

<details>
<summary><b>For LLM Agents</b></summary>

1. Edit `~/.config/opencode/opencode.json` (or existing `opencode.jsonc`; on Windows, `~` resolves to `C:\Users\YourName`).
2. Add `"@benjamolina/opencode-antigravity-guard@latest"` to the `plugin` array.
3. Add the model definitions from [Full models configuration](#models) if static definitions are desired.
4. Verify with:

```bash
opencode run "Hello" --model=google/antigravity-claude-opus-4-6-thinking --variant=max
```

</details>

### Pi & Gentle Shell (`@benjamolina/pi-antigravity-guard`)

1. **Install the extension** in Pi (`~/.pi/agent/settings.json` or `~/.gentle-shell/agent/settings.json`):

   ```bash
   pi install npm:@benjamolina/pi-antigravity-guard
   ```

   Or add `"npm:@benjamolina/pi-antigravity-guard"` to the `"packages"` array in your `settings.json`.

2. **Shared OAuth pool (zero re-login if OpenCode is configured):**
   - If `~/.config/opencode/antigravity-accounts.json` already exists, Pi shares those accounts automatically.
   - Otherwise, authenticate inside Pi:
     ```text
     /login antigravity-guard
     ```

3. **Inspect accounts & live quotas inside Pi:**
   ```text
   /antigravity-accounts
   /antigravity-quota
   ```

See [packages/pi/README.md](packages/pi/README.md) for the complete 17-model Pi catalog, reasoning levels, multimodal/PDF rules, and grounded `google_search` details.

---

## Models

### Model Reference

**Antigravity quota** (OAuth-backed routing for Gemini 4, Gemini 3.x, Claude, and GPT-OSS):

| Model (OpenCode ID) | Variants | Context / Output | Notes |
|---------------------|----------|------------------|-------|
| `antigravity-gemini-4-hydrogen` | low, medium, high, xhigh | 1,048,576 / 262,144 | Gemini 4 Hydrogen (`-tiered` and `-sonar` wire routes also supported; native rows in Pi) |
| `antigravity-gemini-4-neon` | low, medium, high, xhigh | 1,048,576 / 262,144 | Gemini 4 Neon with `xhigh` thinking |
| `antigravity-gemini-4-carbon` | low, medium, high | 1,048,576 / 262,144 | Gemini 4 Carbon |
| `antigravity-gemini-4-argon` | low, medium, high | 1,048,576 / 65,536 | Gemini 4 Argon |
| `antigravity-gemini-3.8-flash` | minimal, low, medium, high | 1,048,576 / 65,536 | Gemini 3.8 Flash |
| `antigravity-gemini-3.8-flash-tiered` | minimal, low, medium, high | 1,048,576 / 65,536 | Gemini 3.8 Flash Tiered |
| `antigravity-gemini-3.7-flash` | minimal, low, medium, high | 1,048,576 / 65,536 | Gemini 3.7 Flash |
| `antigravity-gemini-3.7-flash-tiered` | minimal, low, medium, high | 1,048,576 / 65,536 | Gemini 3.7 Flash Tiered |
| `antigravity-gemini-3.6-flash-tiered` | minimal, low, medium, high | 1,048,576 / 65,536 | Gemini 3.6 Flash Tiered (Pi also exposes `antigravity-gemini-3.6-flash`) |
| `antigravity-gemini-3.5-flash` | minimal, low, medium, high | 1,048,576 / 65,536 | Gemini 3.5 Flash (OpenCode; omitted from Pi static catalog) |
| `antigravity-gemini-3.5-flash-lite` | minimal, low, medium, high | 1,048,576 / 65,535 | Gemini 3.5 Flash Lite (Pi exposes `off, low`) |
| `antigravity-gemini-3.1-pro` | low, high | 1,048,576 / 65,535 | Gemini 3.1 Pro |
| `antigravity-gemini-3-pro` | low, high | 1,048,576 / 65,535 | Gemini 3 Pro |
| `antigravity-gemini-3-flash` | minimal, low, medium, high | 1,048,576 / 65,536 | Gemini 3 Flash |
| `antigravity-claude-opus-4-6-thinking` | low, max | 200,000 / 64,000 | Claude Opus 4.6 Thinking (Pi ID: `antigravity-claude-opus-4.6-thinking`, 250k ctx) |
| `antigravity-claude-sonnet-4-6` | — | 200,000 / 64,000 | Claude Sonnet 4.6 (Pi ID: `antigravity-claude-sonnet-4.6`, 250k ctx) |
| `antigravity-gpt-oss-120b-medium` | — | 131,072 / 32,768 | GPT-OSS 120B Medium (Pi ID: `antigravity-gpt-oss-120b`, `off, medium`) |

**Antigravity SDK / Gemini API projects** (OpenCode API-key backed; used by API-key auth, or as OAuth fallback when configured):

The official Antigravity SDK uses `GEMINI_API_KEY` for local Gemini access. OpenCode supports that path directly for public Gemini 2.5/3.x models while keeping OAuth accounts for Antigravity-only families (`gemini-4-*`, `claude-*`, `gpt-oss-*`).

**Legacy Gemini CLI quota** (separate from Antigravity; used when `cli_first` is true or as quota fallback):

| Model | Notes |
|-------|-------|
| `gemini-2.5-flash` | Gemini 2.5 Flash |
| `gemini-2.5-pro` | Gemini 2.5 Pro |
| `gemini-3-flash-preview` | Gemini 3 Flash (preview) |
| `gemini-3.5-flash` | Gemini 3.5 Flash |
| `gemini-3.7-flash` | Gemini 3.7 Flash |
| `gemini-3.8-flash` | Gemini 3.8 Flash |
| `gemini-3-pro-preview` | Gemini 3 Pro (preview) |
| `gemini-3.1-pro` | Gemini 3.1 Pro |
| `gemini-3.1-pro-preview-customtools` | Gemini 3.1 Pro Preview Custom Tools |

> **Routing Behavior:**
> - **OAuth Antigravity-first (default):** Explicit `antigravity-*` model IDs and image models prefer Antigravity Hub quota first across shared OAuth accounts (`daily -> autopush -> prod` endpoint failover).
> - **Header-style & API-key boundaries:** `claude-*` models always use `antigravity` OAuth headers without `gemini-cli` fallback, while non-Claude OAuth routes allow `antigravity` ↔ `gemini-cli` header-style quota fallback (preserving `gemini-4-*` and `gpt-oss-*` wire IDs). On the `GEMINI_API_KEY` / `agy_sdk` public Gemini API path, `claude-*`, `gemini-4-*`, and `gpt-oss-*` are excluded.
> - **Antigravity SDK / Gemini API (OpenCode):** API-key auth, `GEMINI_API_KEY`, or configured `agy_sdk.cloud_projects` route eligible Gemini 2.5/3.x (and Gemini image) requests — natively or via `antigravity-gemini-*` translation — through `generativelanguage.googleapis.com`.
> - **Legacy CLI-first (`cli_first: true`, OpenCode):** Unprefixed non-image Gemini 2.5/3.x IDs (such as `gemini-3.8-flash` or `gemini-3.1-pro`) prefer the legacy `gemini-cli` quota pool first, whereas `antigravity-*` prefixed IDs and image models still prefer `antigravity` first.
> - When OAuth quota pools are exhausted on OpenCode, configured `agy_sdk.cloud_projects` are used as backup capacity for eligible Gemini 2.5/3.x models before failing if `agy_sdk.enabled: true`, `agy_sdk.api_key_fallback: true`, and usable API-key credentials are present.

**Using variants:**
```bash
opencode run "Hello" --model=google/antigravity-claude-opus-4-6-thinking --variant=max
```

For details on variant configuration and thinking levels, see [docs/MODEL-VARIANTS.md](docs/MODEL-VARIANTS.md).

<details>
<summary><b>Full models configuration (copy-paste ready)</b></summary>

Add this to your `~/.config/opencode/opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": ["@benjamolina/opencode-antigravity-guard@latest"],
  "provider": {
    "google": {
      "models": {
        "antigravity-gemini-4-hydrogen": {
          "name": "Gemini 4 Hydrogen (Antigravity)",
          "limit": { "context": 1048576, "output": 262144 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] },
          "variants": {
            "low": { "thinkingLevel": "low" },
            "medium": { "thinkingLevel": "medium" },
            "high": { "thinkingLevel": "high" },
            "xhigh": { "thinkingLevel": "xhigh" }
          }
        },
        "antigravity-gemini-4-neon": {
          "name": "Gemini 4 Neon (Antigravity)",
          "limit": { "context": 1048576, "output": 262144 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] },
          "variants": {
            "low": { "thinkingLevel": "low" },
            "medium": { "thinkingLevel": "medium" },
            "high": { "thinkingLevel": "high" },
            "xhigh": { "thinkingLevel": "xhigh" }
          }
        },
        "antigravity-gemini-4-carbon": {
          "name": "Gemini 4 Carbon (Antigravity)",
          "limit": { "context": 1048576, "output": 262144 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] },
          "variants": {
            "low": { "thinkingLevel": "low" },
            "medium": { "thinkingLevel": "medium" },
            "high": { "thinkingLevel": "high" }
          }
        },
        "antigravity-gemini-4-argon": {
          "name": "Gemini 4 Argon (Antigravity)",
          "limit": { "context": 1048576, "output": 65536 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] },
          "variants": {
            "low": { "thinkingLevel": "low" },
            "medium": { "thinkingLevel": "medium" },
            "high": { "thinkingLevel": "high" }
          }
        },
        "antigravity-gemini-3.8-flash": {
          "name": "Gemini 3.8 Flash (Antigravity)",
          "limit": { "context": 1048576, "output": 65536 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] },
          "variants": {
            "minimal": { "thinkingLevel": "minimal" },
            "low": { "thinkingLevel": "low" },
            "medium": { "thinkingLevel": "medium" },
            "high": { "thinkingLevel": "high" }
          }
        },
        "antigravity-gemini-3.8-flash-tiered": {
          "name": "Gemini 3.8 Flash Tiered (Antigravity)",
          "limit": { "context": 1048576, "output": 65536 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] },
          "variants": {
            "minimal": { "thinkingLevel": "minimal" },
            "low": { "thinkingLevel": "low" },
            "medium": { "thinkingLevel": "medium" },
            "high": { "thinkingLevel": "high" }
          }
        },
        "antigravity-gemini-3.7-flash": {
          "name": "Gemini 3.7 Flash (Antigravity)",
          "limit": { "context": 1048576, "output": 65536 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] },
          "variants": {
            "minimal": { "thinkingLevel": "minimal" },
            "low": { "thinkingLevel": "low" },
            "medium": { "thinkingLevel": "medium" },
            "high": { "thinkingLevel": "high" }
          }
        },
        "antigravity-gemini-3.7-flash-tiered": {
          "name": "Gemini 3.7 Flash Tiered (Antigravity)",
          "limit": { "context": 1048576, "output": 65536 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] },
          "variants": {
            "minimal": { "thinkingLevel": "minimal" },
            "low": { "thinkingLevel": "low" },
            "medium": { "thinkingLevel": "medium" },
            "high": { "thinkingLevel": "high" }
          }
        },
        "antigravity-gemini-3.6-flash-tiered": {
          "name": "Gemini 3.6 Flash Tiered (Antigravity)",
          "limit": { "context": 1048576, "output": 65536 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] },
          "variants": {
            "minimal": { "thinkingLevel": "minimal" },
            "low": { "thinkingLevel": "low" },
            "medium": { "thinkingLevel": "medium" },
            "high": { "thinkingLevel": "high" }
          }
        },
        "antigravity-gemini-3.5-flash-lite": {
          "name": "Gemini 3.5 Flash Lite (Antigravity)",
          "limit": { "context": 1048576, "output": 65535 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] },
          "variants": {
            "minimal": { "thinkingLevel": "minimal" },
            "low": { "thinkingLevel": "low" },
            "medium": { "thinkingLevel": "medium" },
            "high": { "thinkingLevel": "high" }
          }
        },
        "antigravity-gemini-3-pro": {
          "name": "Gemini 3 Pro (Antigravity)",
          "limit": { "context": 1048576, "output": 65535 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] },
          "variants": {
            "low": { "thinkingLevel": "low" },
            "high": { "thinkingLevel": "high" }
          }
        },
        "antigravity-gemini-3.1-pro": {
          "name": "Gemini 3.1 Pro (Antigravity)",
          "limit": { "context": 1048576, "output": 65535 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] },
          "variants": {
            "low": { "thinkingLevel": "low" },
            "high": { "thinkingLevel": "high" }
          }
        },
        "antigravity-gemini-3-flash": {
          "name": "Gemini 3 Flash (Antigravity)",
          "limit": { "context": 1048576, "output": 65536 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] },
          "variants": {
            "minimal": { "thinkingLevel": "minimal" },
            "low": { "thinkingLevel": "low" },
            "medium": { "thinkingLevel": "medium" },
            "high": { "thinkingLevel": "high" }
          }
        },
        "antigravity-gemini-3.5-flash": {
          "name": "Gemini 3.5 Flash (Antigravity)",
          "limit": { "context": 1048576, "output": 65536 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] },
          "variants": {
            "minimal": { "thinkingLevel": "minimal" },
            "low": { "thinkingLevel": "low" },
            "medium": { "thinkingLevel": "medium" },
            "high": { "thinkingLevel": "high" }
          }
        },
        "antigravity-gpt-oss-120b-medium": {
          "name": "GPT-OSS 120B Medium (Antigravity)",
          "limit": { "context": 131072, "output": 32768 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] }
        },
        "antigravity-claude-sonnet-4-6": {
          "name": "Claude Sonnet 4.6 (Antigravity)",
          "limit": { "context": 200000, "output": 64000 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] }
        },
        "antigravity-claude-opus-4-6-thinking": {
          "name": "Claude Opus 4.6 Thinking (Antigravity)",
          "limit": { "context": 200000, "output": 64000 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] },
          "variants": {
            "low": { "thinkingConfig": { "thinkingBudget": 8192 } },
            "max": { "thinkingConfig": { "thinkingBudget": 32768 } }
          }
        },
        "gemini-2.5-flash": {
          "name": "Gemini 2.5 Flash (Gemini CLI)",
          "limit": { "context": 1048576, "output": 65536 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] }
        },
        "gemini-2.5-pro": {
          "name": "Gemini 2.5 Pro (Gemini CLI)",
          "limit": { "context": 1048576, "output": 65536 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] }
        },
        "gemini-3-flash-preview": {
          "name": "Gemini 3 Flash Preview (Gemini CLI)",
          "limit": { "context": 1048576, "output": 65536 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] }
        },
        "gemini-3.5-flash": {
          "name": "Gemini 3.5 Flash (Gemini CLI)",
          "limit": { "context": 1048576, "output": 65536 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] }
        },
        "gemini-3.7-flash": {
          "name": "Gemini 3.7 Flash (Gemini CLI)",
          "limit": { "context": 1048576, "output": 65536 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] }
        },
        "gemini-3.8-flash": {
          "name": "Gemini 3.8 Flash (Gemini CLI)",
          "limit": { "context": 1048576, "output": 65536 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] }
        },
        "gemini-3-pro-preview": {
          "name": "Gemini 3 Pro Preview (Gemini CLI)",
          "limit": { "context": 1048576, "output": 65535 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] }
        },
        "gemini-3.1-pro": {
          "name": "Gemini 3.1 Pro (Gemini CLI)",
          "limit": { "context": 1048576, "output": 65535 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] }
        },
        "gemini-3.1-pro-preview-customtools": {
          "name": "Gemini 3.1 Pro Preview Custom Tools (Gemini CLI)",
          "limit": { "context": 1048576, "output": 65535 },
          "modalities": { "input": ["text", "image", "pdf"], "output": ["text"] }
        }
      }
    }
  }
}
```

> **Backward Compatibility:** Legacy model names with `antigravity-` prefix (e.g., `antigravity-gemini-3-flash`) still work. The plugin automatically handles model name transformation for both Antigravity and Gemini CLI APIs.

</details>

---

## Multi-Account Setup

Add multiple Google accounts for a higher combined quota. Both OpenCode and Pi automatically rotate across the shared `AccountStorageV4` pool when an account hits soft-quota protection or rate limits.

```bash
opencode auth login         # Add/manage accounts from OpenCode
# or inside Pi / Gentle Shell:
/login antigravity-guard    # Add an account from Pi
/antigravity-accounts       # Inspect, enable, disable, or remove accounts
/antigravity-quota          # Fetch live Antigravity & Gemini CLI quotas
```

**Account management options (via `opencode auth login`):**
- **Configure models** — Auto-configure all plugin models in `opencode.json` / `opencode.jsonc`
- **Check quotas** — View remaining API quota for each account
- **Manage / verify accounts** — Enable, disable, remove, or probe accounts flagged with `validation_required`

For details on load balancing, dual quota pools, and account storage, see [docs/MULTI-ACCOUNT.md](docs/MULTI-ACCOUNT.md).

---

## Troubleshooting

> **Quick Reset**: Most auth issues can be resolved by deleting `~/.config/opencode/antigravity-accounts.json` and running `opencode auth login` (or `/login antigravity-guard` in Pi) again.

### Configuration Path Resolution (All Platforms)

When `$XDG_CONFIG_HOME` and `$OPENCODE_CONFIG_DIR` are unset and `~/.config/opencode/` exists (the standard dual-host setup), **both OpenCode and Pi share `~/.config/opencode/`** on all platforms including Windows; when no OpenCode directory exists, standalone Pi uses `$PI_CODING_AGENT_DIR` or `~/.pi/agent/`:

- **OpenCode (`@benjamolina/opencode-antigravity-guard`):** Resolves `$OPENCODE_CONFIG_DIR` if set, otherwise `($XDG_CONFIG_HOME || ~/.config)/opencode` (creating/using that path even if `$XDG_CONFIG_HOME/opencode` does not exist yet), plus project overrides in `<cwd>/.opencode/antigravity.json`.
- **Pi & Gentle Shell (`@benjamolina/pi-antigravity-guard` via `antigravity-guard-core`):** Cascades `$OPENCODE_CONFIG_DIR` (if set) → `$XDG_CONFIG_HOME/opencode` (if existing directory) → `~/.config/opencode` (if existing directory) → `$PI_CODING_AGENT_DIR` (e.g., `~/.gentle-shell/agent`) or `~/.pi/agent`. If an implicit OpenCode directory exists without `antigravity.json`, user config falls back to `<piAgentDir>/antigravity.json`, followed by project overrides in `<cwd>/.opencode/antigravity.json` and `<cwd>/.pi/antigravity.json`.

| File | Default Shared Path |
|------|---------------------|
| OpenCode config | `~/.config/opencode/opencode.json` (or `opencode.jsonc`) |
| Shared accounts pool | `~/.config/opencode/antigravity-accounts.json` |
| Shared Guard config | `~/.config/opencode/antigravity.json` (plus `.opencode/antigravity.json`, `.pi/antigravity.json` in Pi) |
| Signature cache | `~/.config/opencode/antigravity-signature-cache.json` |
| Debug logs | `~/.config/opencode/antigravity-logs/` |

> **Windows users**: `~` resolves to your user home directory (e.g., `C:\Users\YourName`). Legacy `%APPDATA%\opencode\antigravity-accounts.json` files are migrated automatically to `~/.config/opencode/`.

---

### Multi-Account Auth Issues

If you encounter authentication issues with multiple accounts:

1. Delete the accounts file:
   ```bash
   rm ~/.config/opencode/antigravity-accounts.json
   ```
2. Re-authenticate:
   ```bash
   opencode auth login
   ```

---

### 403 Permission Denied (`rising-fact-p41fc`)

**Error:**
```
Permission 'cloudaicompanion.companions.generateChat' denied on resource 
'//cloudaicompanion.googleapis.com/projects/rising-fact-p41fc/locations/global'
```

**Cause:** Plugin falls back to a default project ID when no valid project is found. This works for Antigravity but fails for Gemini CLI models.

**Solution:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create or select a project
3. Enable the **Gemini for Google Cloud API** (`cloudaicompanion.googleapis.com`)
4. Add `projectId` to your accounts file:
   ```json
   {
     "accounts": [
       {
         "email": "your@email.com",
         "refreshToken": "...",
         "projectId": "your-project-id"
       }
     ]
   }
   ```

> **Note**: Do this for each account in a multi-account setup.

---

### Gemini Model Not Found

Add this to your `google` provider config:

```json
{
  "provider": {
    "google": {
      "npm": "@ai-sdk/google",
      "models": { ... }
    }
  }
}
```

---

### Gemini 3 Models 400 Error ("Unknown name 'parameters'")

**Error:**
```
Invalid JSON payload received. Unknown name "parameters" at 'request.tools[0]'
```

**Causes:**
- Tool schema incompatibility with Gemini's strict protobuf validation
- MCP servers with malformed schemas
- Plugin version regression

**Solutions:**
1. **Update to latest version:**
   ```json
   { "plugin": ["@benjamolina/opencode-antigravity-guard@latest"] }
   ```

2. **Disable MCP servers** one-by-one to find the problematic one

3. **Add npm override:**
   ```json
   { "provider": { "google": { "npm": "@ai-sdk/google" } } }
   ```

---

### MCP Servers Causing Errors

Some MCP servers have schemas incompatible with Antigravity's strict JSON format.

**Common symptom:**
```bash
Invalid function name must start with a letter or underscore
```

Sometimes it shows up as:
```bash
GenerateContentRequest.tools[0].function_declarations[12].name: Invalid function name must start with a letter or underscore
```

This usually means an MCP tool name starts with a number (for example, a 1mcp key like `1mcp_*`). Rename the MCP key to start with a letter (e.g., `gw`) or disable that MCP entry for Antigravity models.

**Diagnosis:**
1. Disable all MCP servers in your config
2. Enable one-by-one until error reappears
3. Report the specific MCP in a [GitHub issue](https://github.com/BenjaMolina/opencode-antigravity-guard/issues)

---

### "All Accounts Rate-Limited" or Over Soft Quota

**Causes:**
- All enabled accounts exceeded `soft_quota_threshold_percent` (default `70%`) with an active future `resetTime` lock, or hit provider `429` rate limits.

**Solutions:**
1. Check live pool status with `opencode auth login` → **Check quotas** or `/antigravity-quota` in Pi
2. Add additional accounts, wait for `resetTime`, or raise `soft_quota_threshold_percent` (up to `100`) in `antigravity.json`
3. Try switching `account_selection_strategy` to `"sticky"` or `"round-robin"` in `antigravity.json`

---

### Session Recovery

If you encounter errors during a session:
1. Type `continue` to trigger the recovery mechanism
2. If blocked, use `/undo` to revert to pre-error state
3. Retry the operation

---

### Using with Oh-My-OpenCode

**Important:** Disable the built-in Google auth to prevent conflicts:

```json
// ~/.config/opencode/oh-my-opencode.json
{
  "google_auth": false,
  "categories": {
    "visual-engineering": { "model": "google/antigravity-gemini-4-carbon" },
    "writing": { "model": "google/antigravity-gemini-3.8-flash" }
  }
}
```

---

### OAuth Callback Issues

<details>
<summary><b>Safari OAuth Callback Fails (macOS)</b></summary>

**Symptoms:**
- "fail to authorize" after successful Google login
- Safari shows "Safari can't open the page"

**Cause:** Safari's "HTTPS-Only Mode" blocks `http://localhost` callback.

**Solutions:**

1. **Use Chrome or Firefox** (easiest):
   Copy the OAuth URL and paste into a different browser.

2. **Disable HTTPS-Only Mode temporarily:**
   - Safari > Settings (⌘,) > Privacy
   - Uncheck "Enable HTTPS-Only Mode"
   - Run `opencode auth login`
   - Re-enable after authentication

</details>

<details>
<summary><b>Port Conflict (Address Already in Use)</b></summary>

**macOS / Linux:**
```bash
# Find process using the port
lsof -i :51121

# Kill if stale
kill -9 <PID>

# Retry
opencode auth login
```

**Windows (PowerShell):**
```powershell
netstat -ano | findstr :51121
taskkill /PID <PID> /F
opencode auth login
```

</details>

<details>
<summary><b>Docker / WSL2 / Remote Development</b></summary>

OAuth callback requires browser to reach `localhost` on the machine running OpenCode.

**WSL2:**
- Use VS Code's port forwarding, or
- Configure Windows → WSL port forwarding

**SSH / Remote:**
```bash
ssh -L 51121:localhost:51121 user@remote
```

**Docker / Containers:**
- OAuth with localhost redirect doesn't work in containers
- Wait 30s for manual URL flow, or use SSH port forwarding

</details>

---

### Configuration Key Typo: `plugin` not `plugins`

The correct key is `plugin` (singular):

```json
{
  "plugin": ["@benjamolina/opencode-antigravity-guard@latest"]
}
```

**Not** `"plugins"` (will cause "Unrecognized key" error).

---

### Migrating Accounts Between Machines

When copying `antigravity-accounts.json` to a new machine:
1. Ensure the plugin is installed (`"@benjamolina/opencode-antigravity-guard@latest"` in OpenCode or `@benjamolina/pi-antigravity-guard` in Pi)
2. Copy `~/.config/opencode/antigravity-accounts.json`
3. If you get an auth or `invalid_grant` error, the refresh token may be revoked — re-authenticate

## Known Plugin Interactions
For details on load balancing, dual quota pools, and account storage, see [docs/MULTI-ACCOUNT.md](docs/MULTI-ACCOUNT.md).

---

## Plugin Compatibility

### @tarquinen/opencode-dcp

DCP creates synthetic assistant messages that lack thinking blocks. **List this plugin BEFORE DCP:**

```json
{
  "plugin": [
    "@benjamolina/opencode-antigravity-guard@latest",
    "@tarquinen/opencode-dcp@latest"
  ]
}
```

### oh-my-opencode

Disable built-in auth and override agent models in `oh-my-opencode.json`:

```json
{
  "google_auth": false,
  "agents": {
    "frontend-ui-ux-engineer": { "model": "google/antigravity-gemini-4-carbon" },
    "document-writer": { "model": "google/antigravity-gemini-3.8-flash" },
    "multimodal-looker": { "model": "google/antigravity-gemini-3.8-flash" }
  }
}
```

> **Tip:** When spawning parallel subagents, enable `pid_offset_enabled: true` in `antigravity.json` to distribute sessions across accounts.

### Plugins you don't need

- **gemini-auth plugins** — Not needed. This plugin handles all Google OAuth.

---

## Configuration

Create `~/.config/opencode/antigravity.json` (shared automatically by OpenCode and Pi, or `~/.pi/agent/antigravity.json` / `~/.gentle-shell/agent/antigravity.json` in standalone Pi setups) for optional settings:

```json
{
  "$schema": "https://raw.githubusercontent.com/BenjaMolina/opencode-antigravity-guard/main/assets/antigravity.schema.json"
}
```

Most users don't need to configure anything — defaults work well.

### Model Behavior

| Option | Default | What it does |
|--------|---------|--------------
| `keep_thinking` | `false` | Preserve Claude's thinking across turns. **Warning:** enabling may degrade model stability. |
| `session_recovery` | `true` | Auto-recover from tool errors |
| `cli_first` | `false` | Route Gemini models to the legacy Gemini CLI path first (Claude and image models stay on Antigravity). |
| `agy_sdk.enabled` | `true` | Enables the Antigravity SDK / Gemini API key route for Gemini requests. |
| `agy_sdk.prefer_for_gemini` | `false` | When API keys are configured, use the Gemini API route before OAuth-backed Antigravity for Gemini models. |
| `agy_sdk.api_key_fallback` | `true` | Use configured API keys / Cloud Projects when OAuth Antigravity and legacy Gemini CLI quotas are unavailable. |
| `model_discovery.enabled` | `true` | Load provider models dynamically from Gemini API / Antigravity model APIs, with bundled static definitions as fallback. |

### Antigravity SDK / Gemini API keys

The official Antigravity SDK quickstart uses `GEMINI_API_KEY`. You can provide one key via environment variable:

```bash
GEMINI_API_KEY=your-key opencode run "Hello" --model=google/gemini-3-pro
```

For multiple Cloud Projects / API keys, add them to `~/.config/opencode/antigravity.json`:

```json
{
  "agy_sdk": {
    "api_key_fallback": true,
    "prefer_for_gemini": false,
    "cloud_projects": [
      { "label": "primary", "project_id": "my-project", "api_key": "..." },
      { "label": "backup", "project_id": "my-backup-project", "api_key": "..." }
    ]
  }
}
```

Keep this file private: API keys are stored in your local OpenCode config and are sent to Gemini with the `x-goog-api-key` header, never in the request URL. Do not commit `antigravity.json` with real keys.

Set `prefer_for_gemini: true` if you want Gemini models to use the newer Gemini API path before OAuth-backed Antigravity. OAuth multi-account rotation remains active for Antigravity/Claude and as fallback when `prefer_for_gemini` keys are unavailable. `cli_first` remains the legacy Gemini CLI compatibility mode.

### Account Rotation

| Your Setup | Recommended Config |
|------------|-------------------|
| **1 account** | `"account_selection_strategy": "sticky"` |
| **2-5 accounts** | Default (`"hybrid"`) works great |
| **5+ accounts** | `"account_selection_strategy": "round-robin"` |
| **Parallel agents** | Add `"pid_offset_enabled": true` |

### Quota Protection

| Option | Default | What it does |
|--------|---------|--------------|
| `soft_quota_threshold_percent` | `70` | Skip account when quota usage reaches this percentage. Prevents Google from penalizing accounts that fully exhaust quota. Set to `100` to disable. |
| `quota_refresh_interval_minutes` | `15` | Background quota refresh interval. After successful API requests, refreshes quota cache if older than this interval. Set to `0` to disable. |
| `soft_quota_cache_ttl_minutes` | `"auto"` | How long quota cache is considered fresh. `"auto"` = max(2 × refresh interval, 10 minutes). Set a number (1-120) for fixed TTL. |

> **How it works**: Quota cache is refreshed automatically after API requests (when older than `quota_refresh_interval_minutes`) and manually via "Check quotas" in `opencode auth login`. If an account reaches the threshold and has a valid future `resetTime`, it remains skipped even after the normal cache TTL expires. Missing or invalid reset metadata remains fail-open once the cache is stale. When ALL accounts exceed the threshold, the plugin waits for the earliest quota reset time (like rate limit behavior). If wait time exceeds `max_rate_limit_wait_seconds`, it errors immediately.

### Rate Limit Scheduling

Control how the plugin handles rate limits:

| Option | Default | What it does |
|--------|---------|--------------|
| `scheduling_mode` | `"cache_first"` | `"cache_first"` = wait for same account (preserves prompt cache), `"balance"` = switch immediately, `"performance_first"` = round-robin |
| `max_cache_first_wait_seconds` | `60` | Max seconds to wait in cache_first mode before switching accounts |
| `failure_ttl_seconds` | `3600` | Reset failure count after this many seconds (prevents old failures from permanently penalizing accounts) |

**When to use each mode:**
- **cache_first** (default): Best for long conversations. Waits for the same account to recover, preserving your prompt cache.
- **balance**: Best for quick tasks. Switches accounts immediately when rate-limited for maximum availability.
- **performance_first**: Best for many short requests. Distributes load evenly across all accounts.

### App Behavior

| Option | Default | What it does |
|--------|---------|--------------|
| `quiet_mode` | `false` | Hide toast notifications |
| `debug` | `false` | Enable debug file logging (`~/.config/opencode/antigravity-logs/`) |
| `debug_tui` | `false` | Show debug logs in the TUI log panel (independent from `debug`) |
| `auto_update` | `true` | Auto-update plugin |

For all options, see [docs/CONFIGURATION.md](docs/CONFIGURATION.md).

**Environment variables:**
```bash
OPENCODE_CONFIG_DIR=/path/to/config opencode  # Custom config directory
OPENCODE_ANTIGRAVITY_DEBUG=1 opencode         # Enable debug file logging
OPENCODE_ANTIGRAVITY_DEBUG=2 opencode         # Verbose debug file logging
OPENCODE_ANTIGRAVITY_DEBUG_TUI=1 opencode     # Enable TUI log panel debug output
```

---

## Troubleshooting

See the full [Troubleshooting Guide](docs/TROUBLESHOOTING.md) for solutions to common issues including:

- Auth problems and token refresh
- "Model not found" errors
- Session recovery
- Gemini CLI permission errors
- Safari OAuth issues
- Plugin compatibility
- Migration guides

---

## Documentation

- [Pi Package](packages/pi/README.md) — Pi & Gentle Shell extension (`antigravity-guard`), 17-model catalog, shared pool commands, tool loops, multimodal/PDF, and grounded search
- [Shared Core](packages/core/README.md) — Framework-neutral Antigravity Guard runtime primitives
- [Configuration](docs/CONFIGURATION.md) — All configuration options
- [Multi-Account](docs/MULTI-ACCOUNT.md) — Load balancing, dual quota pools, account storage
- [Model Variants](docs/MODEL-VARIANTS.md) — Thinking budgets and variant system
- [Troubleshooting](docs/TROUBLESHOOTING.md) — Common issues and fixes
- [Architecture](docs/ARCHITECTURE.md) — How the plugin works
- [API Spec](docs/ANTIGRAVITY_API_SPEC.md) — Antigravity API reference

---

## Credits

- [opencode-antigravity-auth](https://github.com/NoeFabris/opencode-antigravity-auth) & [opencode-antigravity-auth-updated](https://github.com/insign/opencode-antigravity-auth-updated)
- [opencode-gemini-auth](https://github.com/jenslys/opencode-gemini-auth) by [@jenslys](https://github.com/jenslys)
- [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)

## License

MIT License. See [LICENSE](LICENSE) for details.

<details>
<summary><b>Legal</b></summary>

### Intended Use

- Personal / internal development only
- Respect internal quotas and data handling policies
- Not for production services or bypassing intended limits

### Warning

By using this plugin, you acknowledge:

- **Terms of Service risk** — This approach may violate ToS of AI model providers
- **Account risk** — Providers may suspend or ban accounts
- **No guarantees** — APIs may change without notice
- **Assumption of risk** — You assume all legal, financial, and technical risks

### Disclaimer

- Not affiliated with Google. This is an independent open-source project.
- "Antigravity", "Gemini", "Google Cloud", and "Google" are trademarks of Google LLC.

</details>
