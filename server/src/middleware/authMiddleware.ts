import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import asyncHandler from "express-async-handler";
import UserModel, { User } from "../models/userModel";

declare global {
  namespace Express {
    interface Request {
      user?: Omit<User, "passwordHash"> & { id: string };
    }
  }
}

const protect = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      try {
        token = req.headers.authorization.split(" ")[1];

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
          id: string;
        };

        // Get user from the token ID
        const userData = await UserModel.findById(decoded.id).select({
          passwordHash: 0,
          createdAt: 0,
          updatedAt: 0,
          __v: 0,
        });

        if (!userData) {
          res.status(401);
          throw new Error("Not authorized, user not found");
        }

        req.user = { ...userData, id: decoded.id };

        next();
      } catch (error) {
        res.status(401);
        throw new Error("Not authorized, token failed");
      }
    }

    if (!token) {
      res.status(401);
      throw new Error("Unauthorized");
    }
  }
);

export { protect };
