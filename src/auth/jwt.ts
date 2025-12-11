import * as jwt from "jsonwebtoken";

export const verifyToken = (token: string) => {
  try {
    return jwt.verify(token, process.env.SUPER_SECRET!);
  } catch (error) {
    return null;
  }
};
