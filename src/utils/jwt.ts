import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET as string;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET as string;

// generation access token et refresh token
export const generateAccessToken = (payload: object) =>
{
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });
};

export const generateRefreshToken = (payload: object) =>
{
  return jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn: "7d" });
};

// verification access token et refresh token
export const verifyAccessToken = (token: string) => 
{
  return jwt.verify(token, JWT_SECRET);
};

export const verifyRefreshToken = (token: string) => 
{
  return jwt.verify(token, JWT_REFRESH_SECRET);
};
