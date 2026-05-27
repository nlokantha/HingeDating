// src/middleware/validate.ts

import type { Request, Response, NextFunction } from 'express';
import {  ZodError } from 'zod';


export const validate = (schema: any) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body:   req.body,
        query:  req.query,
        params: req.params,
      });
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        res.status(422).json({
          error: {
            code:    'VALIDATION_ERROR',
            message: 'Invalid request data',
            fields:  err.flatten().fieldErrors,
          },
        });
        return;
      }
      next(err);
    }
  };