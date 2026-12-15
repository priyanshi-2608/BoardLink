const test = require("node:test");
const assert = require("node:assert/strict");

const validateEnv = require("../config/validateEnv");

const validEnv = {
  PORT: "5000",
  NODE_ENV: "development",
  CLIENT_URL: "http://localhost:5173",
  MONGO_URI: "mongodb://127.0.0.1:27017/boardlink",
};

test("should accept valid environment variables", () => {
  assert.doesNotThrow(() => validateEnv(validEnv));
});

test("should reject missing environment variables", () => {
  const env = { ...validEnv, MONGO_URI: "" };

  assert.throws(
    () => validateEnv(env),
    /Missing required environment variables: MONGO_URI/
  );
});

test("should reject an invalid PORT", () => {
  const env = { ...validEnv, PORT: "70000" };

  assert.throws(
    () => validateEnv(env),
    /PORT must be a valid port number/
  );
});

test("should reject an invalid NODE_ENV", () => {
  const env = { ...validEnv, NODE_ENV: "staging" };

  assert.throws(
    () => validateEnv(env),
    /NODE_ENV must be development, production, or test/
  );
});

test("should reject an invalid CLIENT_URL", () => {
  const env = { ...validEnv, CLIENT_URL: "not-a-url" };

  assert.throws(
    () => validateEnv(env),
    /CLIENT_URL must be a valid URL/
  );
});

test("should reject an invalid MONGO_URI", () => {
  const env = { ...validEnv, MONGO_URI: "invalid-database-uri" };

  assert.throws(
    () => validateEnv(env),
    /MONGO_URI must be a valid MongoDB connection URI/
  );
});
