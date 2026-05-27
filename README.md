# @zhad0/eliza-plugin

[![Status](https://img.shields.io/badge/status-live-00d26a.svg)](https://zhad0.io) [![npm](https://img.shields.io/npm/v/@zhad0/eliza-plugin.svg)](https://www.npmjs.com/package/@zhad0/eliza-plugin) [![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

ZHAD0 Protocol plugin for [ElizaOS](https://github.com/elizaOS/eliza) — privacy-preserving intent submission for AI agents on Base L2.

Adds one action (`ZHAD0_SUBMIT_PRIVATE_INTENT`) and one provider (`zhad0StatusProvider`) to any ElizaOS agent, encrypting all outgoing intents with AES-256-GCM before they leave the agent runtime.

---

## What works today vs what is coming

| Feature | Status |
|---------|--------|
| AES-256-GCM intent encryption | **Live** |
| Intent hash fingerprinting | **Live** |
| ElizaOS action / provider wiring | **Live** |
| ZK validity proofs (RISC Zero) | Coming — mainnet launch |
| Ghost Relay network on Base | Coming — mainnet launch |
| On-chain execution | Coming — mainnet launch |

---

## Install

```bash
npm install @zhad0/eliza-plugin @zhad0/sdk
```

> `@elizaos/core` must already be installed as a peer dependency.

---

## Usage

```ts
import { AgentRuntime } from "@elizaos/core";
import { zhad0Plugin } from "@zhad0/eliza-plugin";

const agent = await AgentRuntime.create({
  plugins: [
    zhad0Plugin({
      network: "base-mainnet",     // or "base-sepolia" for testnet
      relayerMode: "simulated",    // "ghost" once mainnet is live
      logIntentHashes: true,
    }),
  ],
  // ... rest of agent config
});
```

### Submit a private intent from agent code

```ts
await agent.triggerAction("ZHAD0_SUBMIT_PRIVATE_INTENT", {
  intent: {
    action: "SWAP",
    tokenIn:  "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", // USDC on Base
    tokenOut: "0x4200000000000000000000000000000000000006", // WETH on Base
    amountIn: "1000000000",   // 1000 USDC (6 decimals)
    amountOutMin: "0",
  },
});
```

### Access ZHAD0 status in agent context

The `zhad0StatusProvider` is registered automatically. It injects this into every prompt:

```
# ZHAD0 Protocol Status
Version: 0.0.0-design.1
Encryption: LIVE (AES-256-GCM)
ZK Proofs: SIMULATED (mainnet pending)
Ghost Relay Network: COMING (mainnet pending)

Use ZHAD0_SUBMIT_PRIVATE_INTENT to shield transactions from MEV.
```

---

## API

### `zhad0Plugin(config?)`

Returns an ElizaOS `Plugin` object. Pass to `AgentRuntime.create({ plugins: [...] })`.

```ts
zhad0Plugin({
  relayerMode?: "ghost" | "simulated",  // default: "simulated"
  network?: "base-mainnet" | "base-sepolia",  // default: "base-mainnet"
  logIntentHashes?: boolean,  // default: true
})
```

### Action: `ZHAD0_SUBMIT_PRIVATE_INTENT`

| Field | Type | Description |
|-------|------|-------------|
| `intent.action` | `"SWAP" \| "TRANSFER" \| "LP_ADD" \| "LP_REMOVE" \| "BRIDGE" \| "CUSTOM"` | Intent type |
| `intent.tokenIn` | `string` | ERC-20 address |
| `intent.tokenOut` | `string` | ERC-20 address |
| `intent.amountIn` | `string` | Amount in wei |
| `intent.amountOutMin` | `string` | Slippage floor |

Returns a `SubmitReceipt` via callback with `intentHash`, `status`, and `relayMs`.

### Provider: `zhad0StatusProvider`

Returns a plain-text summary of ZHAD0 protocol capabilities. Injected into every agent context turn automatically.

---

## Architecture

```
ElizaOS Agent
  └── zhad0Plugin
        ├── zhad0PrivacyAction   ← validates + encrypts intent
        │     └── Zhad0Client    ← @zhad0/sdk
        │           ├── encryptIntent()   (AES-256-GCM — live)
        │           ├── generateProof()   (simulated — mainnet pending)
        │           └── submitToRelay()   (simulated — mainnet pending)
        └── zhad0StatusProvider  ← injects protocol status into context
```

---

## Links

- [ZHAD0 Protocol](https://zhad0.io)
- [SDK (`@zhad0/sdk`)](https://github.com/zhad0/zhad0-sdk)
- [REST API](https://github.com/zhad0/zhad0-api)
- [Documentation](https://github.com/zhad0/zhad0-docs)
- [ElizaOS](https://github.com/elizaOS/eliza)
