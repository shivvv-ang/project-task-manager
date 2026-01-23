import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt.js";
import { AppError } from "../utils/AppError.js";

export interface AuthRequest extends Request {
  user?: {
    userId: string;
  };
}

export const requireAuth = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  const token = req.cookies?.access_token;

  // No token
  if (!token) {
    throw new AppError("UNAUTHORIZED", "Authentication required", 401);
  }

  try {
    const payload = verifyToken(token);

    req.user = {
      userId: payload.userId,
    };

    next();
  } catch (err) {
    //  Token invalid / expired → clear cookie
    res.clearCookie("access_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    throw new AppError(
      "SESSION_EXPIRED",
      "Session expired. Please sign in again.",
      401,
    );
  }
};
