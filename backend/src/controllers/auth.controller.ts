import { Request, Response } from "express";
import { registerSchema, loginSchema } from "../validation/auth.schema.js";
import { registerUser, loginUser } from "../services/auth.service.js";
import { logger } from "../utils/logger.js";

export const register = async (req: Request, res: Response) => {
  logger.info("[AUTH] Register attempt", { email: req.body?.email });
  const data = registerSchema.parse(req.body);
  await registerUser(data);

  logger.info("[AUTH] Register success", { email: data.email });

  res.status(201).json({
    success: true,
    message: "User registered successfully",
  });
};

export const login = async (req: Request, res: Response) => {
  logger.info("[AUTH] Login attempt", { email: req.body?.email });
  const data = loginSchema.parse(req.body);
  const token = await loginUser(data.email, data.password);

  logger.info("[AUTH] Login success", { email: data.email });

  res.cookie("access_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 24 * 60 * 60 * 1000,
  });

  res.json({
    success: true,
    message: "Login successful",
  });
};
