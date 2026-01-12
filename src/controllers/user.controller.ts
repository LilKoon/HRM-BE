import { UserService } from "../services/user.service";
import express, { Request, Response } from "express";





const userService = new UserService();

export class UserController {
    async addUser(req: Request, res: Response) {
        try {
            const newUser = await userService.addUser(req.body);

            res.json({
                message: "Tạo user thành công!",
                information: newUser,
            });

            return newUser;
        } catch (error: any) {
            res.status(400).json({
                message: error.message,
            });
        }
    };

    async getUser(includeBlocked?: string) {
        return await userService.getUser(includeBlocked);
    };

    async getUserById(userID: number, includeBlocked?: string) {
        return await userService.findById(userID, includeBlocked);
    };

    async softDeleteUser(inputId: number) {
        return await userService.softDeleteUser(inputId);
    };

    async restoreUser(inputId: number) {
        return await userService.restoreUser(inputId);
    };

    async updateUser(inputId: number, inputName: string, inputEmail: string, inputAge: number) {
        return await userService.updateUser(inputId, inputName, inputEmail, inputAge);
    };

    async changeStatusUser(inputId: number, inputStatus: string) {
        return await userService.changeStatusUser(inputId, inputStatus);
    };

};