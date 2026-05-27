import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/appError";
import { fail } from "../utils/envelope";


export const errorHandler = (
    err:unknown,
    _req:Request,
    res:Response,
    _next:NextFunction
)=> {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json(fail(err.message, "APP_ERROR"));
    }

    // if (err instanceof MulterError) {
    //     return res.status(400).json(fail(err.message, "UPLOAD_ERROR"));
    // }

    console.error("Unexpected error:", err);
    return res.status(500).json(fail("Internal server error", "INTERNAL"));
}