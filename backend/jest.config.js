
const { createDefaultPreset } = require("ts-jest");

const tsJestTransformCfg = createDefaultPreset().transform;

/** @type {import("jest").Config} **/
module.exports = {
  testEnvironment: "node",

  transform: {
    ...tsJestTransformCfg,
  },

  collectCoverage: true,

  collectCoverageFrom: [
    "src/**/*.ts",
    "!src/**/*.d.ts",
    "!src/servidor.ts",
  ],

  coveragePathIgnorePatterns: [
    "/node_modules/",
    "/dist/",
    "/test/",
  ],

  coverageReporters: [
    "text",
    "json-summary",
    "lcov",
  ],

  testPathIgnorePatterns: [
  "/node_modules/",
  "/dist/"
],
};
