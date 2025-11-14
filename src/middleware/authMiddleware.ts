import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export function verifyToken(req: Request, res: Response, next: NextFunction) {
  const header = req.headers["authorization"];

  if (!header) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, "supersecreto123");
    (req as any).user = decoded; // guardamos info del usuario
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}
