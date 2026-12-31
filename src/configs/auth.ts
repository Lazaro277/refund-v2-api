const secret = process.env.JWT_SECRET;

if (!secret) {
  throw new Error("JWT_SECRET environment variable is required");
}

export const authConfig = {
  jwt: {
    secret,
    expiresIn: "1d" as const,
  },
};
