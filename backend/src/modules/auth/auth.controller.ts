import { AuthService } from "./auth.service";
import type { NextFunction, Request, Response } from "express";


const authService = new AuthService();


export const register = async (req: Request, res: Response, next: NextFunction) => {
    try{
        const result = await authService.signUp(req.body);
        res.status(201).json(result);
    }catch(err){
        next(err);
    }
}

export const login = async (req: Request, res: Response, next: NextFunction) => {
    try{
        const result = await authService.login(req.body);
        res.status(200).json(result);
    }catch(err){
        next(err);
    }
}

export const confirmSignUp = async (req: Request, res: Response, next: NextFunction) => {
    try{
        const { email, code } = req.body;
        const result = await authService.confirmSignUp(email, code);
        res.status(200).json(result);
    }catch(err){
        next(err);
    }
}