import * as jwt from 'jsonwebtoken'
import { AuthService } from '../services/auth.service';
import express, { Request, Response } from "express";

export class AuthController {
    async login(req: any, res: any) {
        try {
            const authService = new AuthService();
            const user = await authService.login({ username: req.body.username, password: req.body.password });



            const token = jwt.sign({
                userID: user.userId, username: user.userName
            }, 'TEST', { expiresIn: '1h' }
            );

            return res.json({ token, user });
        } catch (error: any) {
            res.status(401).json({
                message: "Invalid username or password! "
            })
        }
    }

    
}