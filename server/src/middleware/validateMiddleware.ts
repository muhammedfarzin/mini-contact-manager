import { Request, Response, NextFunction } from "express";
import { ZodObject, ZodError } from "zod";
import asyncHandler from "express-async-handler";

const validate = (schema: ZodObject) =>
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      return next();
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400);
        const errorMessages = error.issues.map((err) => ({
          path: err.path.join("."),
          message: err.message,
        }));

        throw new Error(
          `Invalid input: ${errorMessages.map((e) => e.message).join(", ")}`
        );
      }

      next(error);
    }
  });

export default validate;
