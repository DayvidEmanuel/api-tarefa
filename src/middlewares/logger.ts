import { Request, Response, NextFunction } from "express";

export default function logger(req: Request, res: Response, next: NextFunction) {
  const horario = new Date().toLocaleTimeString();
  console.log(`[${horario}] ${req.method} ${req.url}`);
  next();
}