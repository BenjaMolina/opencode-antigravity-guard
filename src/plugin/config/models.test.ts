import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import {
  OPENCODE_MODEL_DEFINITIONS,
  modelsFromAntigravityAvailableModels,
  modelsFromGeminiApi,
} from "./models";

const getModel = (name: string) => {
  const model = OPENCODE_MODEL_DEFINITIONS[name];
  if (!model) {
    throw new Error(`Missing model definition for ${name}`);
  }
  return model;
};

describe("OPENCODE_MODEL_DEFINITIONS", () => {
  it("includes the full set of configured models", () => {
    const modelNames = Object.keys(OPENCODE_MODEL_DEFINITIONS).sort();

    expect(modelNames).toEqual([
      "antigravity-claude-opus-4-6-thinking",
      "antigravity-claude-sonnet-4-6",
      "antigravity-gemini-3-flash",
      "antigravity-gemini-3-pro",
      "antigravity-gemini-3.1-pro",
      "antigravity-gemini-3.5-flash",
      "antigravity-gemini-3.5-flash-lite",
      "antigravity-gemini-3.6-flash-tiered",
      "antigravity-gemini-3.7-flash",
      "antigravity-gemini-3.7-flash-tiered",
      "antigravity-gemini-3.8-flash",
      "antigravity-gemini-3.8-flash-tiered",
      "antigravity-gemini-4-argon",
      "antigravity-gemini-4-carbon",
      "antigravity-gemini-4-hydrogen",
      "antigravity-gemini-4-neon",
      "antigravity-gpt-oss-120b-medium",
      "gemini-2.5-flash",
      "gemini-2.5-pro",
      "gemini-3-flash-preview",
      "gemini-3-pro-preview",
      "gemini-3.1-pro",
      "gemini-3.1-pro-preview-customtools",
      "gemini-3.5-flash",
      "gemini-3.7-flash",
      "gemini-3.8-flash",
    ]);
  });

  it("keeps the root README copy-paste model configuration in sync", () => {
    const readme = readFileSync(new URL("../../../README.md", import.meta.url), "utf8");
    const snippet = /<summary><b>Full models configuration[^\n]*\n[\s\S]*?```json\r?\n([\s\S]+?)\r?\n```/.exec(
      readme,
    )?.[1];

    expect(snippet).toBeDefined();
    expect(JSON.parse(snippet ?? "{}").provider?.google?.models).toEqual(
      OPENCODE_MODEL_DEFINITIONS,
    );
  });

  it("defines Gemini 4, 3.5 Flash Lite, and GPT-OSS limits and xhigh variants", () => {
    expect(getModel("antigravity-gemini-4-argon")).toMatchObject({
      limit: { context: 1048576, output: 65536 },
      variants: {
        low: { thinkingLevel: "low" },
        medium: { thinkingLevel: "medium" },
        high: { thinkingLevel: "high" },
      },
    });
    expect(getModel("antigravity-gemini-4-carbon")).toMatchObject({
      limit: { context: 1048576, output: 262144 },
      variants: {
        low: { thinkingLevel: "low" },
        medium: { thinkingLevel: "medium" },
        high: { thinkingLevel: "high" },
      },
    });
    expect(getModel("antigravity-gemini-4-neon")).toMatchObject({
      limit: { context: 1048576, output: 262144 },
      variants: {
        low: { thinkingLevel: "low" },
        medium: { thinkingLevel: "medium" },
        high: { thinkingLevel: "high" },
        xhigh: { thinkingLevel: "xhigh" },
      },
    });
    expect(getModel("antigravity-gemini-4-hydrogen")).toMatchObject({
      limit: { context: 1048576, output: 262144 },
      variants: {
        low: { thinkingLevel: "low" },
        medium: { thinkingLevel: "medium" },
        high: { thinkingLevel: "high" },
        xhigh: { thinkingLevel: "xhigh" },
      },
    });
    expect(getModel("antigravity-gemini-3.5-flash-lite").limit).toEqual({
      context: 1048576,
      output: 65535,
    });
    expect(getModel("antigravity-gpt-oss-120b-medium").limit).toEqual({
      context: 131072,
      output: 32768,
    });
  });

  it("defines Gemini 3 variants for Antigravity models", () => {
    expect(getModel("antigravity-gemini-3-pro").variants).toEqual({
      low: { thinkingLevel: "low" },
      high: { thinkingLevel: "high" },
    });

    expect(getModel("antigravity-gemini-3.1-pro").variants).toEqual({
      low: { thinkingLevel: "low" },
      high: { thinkingLevel: "high" },
    });

    expect(getModel("antigravity-gemini-3-flash").variants).toEqual({
      minimal: { thinkingLevel: "minimal" },
      low: { thinkingLevel: "low" },
      medium: { thinkingLevel: "medium" },
      high: { thinkingLevel: "high" },
    });

    expect(getModel("antigravity-gemini-3.5-flash").variants).toEqual({
      minimal: { thinkingLevel: "minimal" },
      low: { thinkingLevel: "low" },
      medium: { thinkingLevel: "medium" },
      high: { thinkingLevel: "high" },
    });

    expect(getModel("antigravity-gemini-3.8-flash").variants).toEqual({
      minimal: { thinkingLevel: "minimal" },
      low: { thinkingLevel: "low" },
      medium: { thinkingLevel: "medium" },
      high: { thinkingLevel: "high" },
    });
  });

  it("defines thinking budget variants for Claude thinking models", () => {
    expect(getModel("antigravity-claude-opus-4-6-thinking").variants).toEqual({
      low: { thinkingConfig: { thinkingBudget: 8192 } },
      max: { thinkingConfig: { thinkingBudget: 32768 } },
    });
  });
});

describe("dynamic model discovery helpers", () => {
  it("converts Gemini models.list metadata into OpenCode models", () => {
    const models = modelsFromGeminiApi([
      {
        name: "models/gemini-2.5-flash",
        displayName: "Gemini 2.5 Flash",
        inputTokenLimit: 1000,
        outputTokenLimit: 2000,
        supportedGenerationMethods: ["generateContent"],
      },
      {
        name: "models/text-embedding-004",
        displayName: "Text Embedding 004",
        supportedGenerationMethods: ["embedContent"],
      },
    ]);

    expect(models["gemini-2.5-flash"]).toMatchObject({
      name: "Gemini 2.5 Flash (Gemini API)",
      limit: { context: 1000, output: 2000 },
      modalities: { input: ["text", "image", "pdf"], output: ["text"] },
    });
    expect(models["text-embedding-004"]).toBeUndefined();
  });

  it("keeps Gemini models.list resource names distinct from shared base aliases", () => {
    const models = modelsFromGeminiApi([
      {
        name: "models/gemini-2.5-flash-001",
        baseModelId: "gemini-2.5-flash",
        displayName: "Gemini 2.5 Flash 001",
        inputTokenLimit: 1000,
        outputTokenLimit: 2000,
        supportedGenerationMethods: ["generateContent"],
      },
      {
        name: "models/gemini-2.5-flash-002",
        baseModelId: "gemini-2.5-flash",
        displayName: "Gemini 2.5 Flash 002",
        inputTokenLimit: 3000,
        outputTokenLimit: 4000,
        supportedGenerationMethods: ["generateContent"],
      },
    ]);

    expect(models["gemini-2.5-flash-001"]?.limit).toEqual({ context: 1000, output: 2000 });
    expect(models["gemini-2.5-flash-002"]?.limit).toEqual({ context: 3000, output: 4000 });
  });

  it("converts Antigravity available models while preserving curated variants", () => {
    const models = modelsFromAntigravityAvailableModels({
      "gemini-3-flash": {
        displayName: "Gemini 3 Flash",
        modelName: "gemini-3-flash",
      },
      "claude-sonnet-4-6": {
        displayName: "Claude Sonnet 4.6",
      },
    });

    expect(models["antigravity-gemini-3-flash"]?.variants).toEqual({
      minimal: { thinkingLevel: "minimal" },
      low: { thinkingLevel: "low" },
      medium: { thinkingLevel: "medium" },
      high: { thinkingLevel: "high" },
    });
    expect(models["antigravity-claude-sonnet-4-6"]).toMatchObject({
      name: "Claude Sonnet 4.6 (Antigravity)",
      limit: { context: 200000, output: 64000 },
    });

    const gemini4AndGpt = modelsFromAntigravityAvailableModels({
      "gemini-4-neon-xhigh": { displayName: "Gemini 4 Neon XHigh" },
      "gpt-oss-120b-medium": { displayName: "GPT-OSS 120B Medium" },
    });
    expect(gemini4AndGpt["antigravity-gemini-4-neon-xhigh"]?.limit).toEqual({
      context: 1048576,
      output: 262144,
    });
    expect(gemini4AndGpt["antigravity-gpt-oss-120b-medium"]?.limit).toEqual({
      context: 131072,
      output: 32768,
    });
  });
});
