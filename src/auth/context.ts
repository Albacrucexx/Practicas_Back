import { verifyToken } from "./jwt";
import users from "../models/users";

export const getUserFromToken = async (authHeader?: string) => {
  if (!authHeader) return null;

  const token = authHeader.replace("Bearer ", "");
  const decoded: any = verifyToken(token);

  if (!decoded) return null;

  return await users.findById(decoded.userId);
};
