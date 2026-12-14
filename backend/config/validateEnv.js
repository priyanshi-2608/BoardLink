const validateEnv = (env = process.env) => {
  const { PORT, NODE_ENV, CLIENT_URL, MONGO_URI } = env;

  const missingVariables = [];

  if (!PORT) missingVariables.push("PORT");
  if (!NODE_ENV) missingVariables.push("NODE_ENV");
  if (!CLIENT_URL) missingVariables.push("CLIENT_URL");
  if (!MONGO_URI) missingVariables.push("MONGO_URI");

  if (missingVariables.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingVariables.join(", ")}`
    );
  }

  const port = Number(PORT);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be a valid port number.");
  }

  if (!["development", "production", "test"].includes(NODE_ENV)) {
    throw new Error(
      "NODE_ENV must be development, production, or test."
    );
  }

  try {
    new URL(CLIENT_URL);
  } catch {
    throw new Error("CLIENT_URL must be a valid URL.");
  }

  if (
    !MONGO_URI.startsWith("mongodb://") &&
    !MONGO_URI.startsWith("mongodb+srv://")
  ) {
    throw new Error("MONGO_URI must be a valid MongoDB connection URI.");
  }
};

module.exports = validateEnv;
