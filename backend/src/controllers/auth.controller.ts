import { Request, Response } from "express";
import { registerSchema, loginSchema } from "../validation/auth.schema.js";
import { registerUser, loginUser } from "../services/auth.service.js";

export const register = async (req: Request, res: Response) => {  
  const data = registerSchema.parse(req.body);
  await registerUser(data);

  res.status(201).json({
    success: true,
    message: "User registered successfully",
  });
};

export const login = async (req: Request, res: Response) => {
  const data = loginSchema.parse(req.body);
  const token = await loginUser(data.email, data.password);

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
