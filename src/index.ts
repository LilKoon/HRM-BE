import express, { Request, Response } from "express";
import dotenv from "dotenv";
import "reflect-metadata";
import { AppDataSource } from "./data-source";
import { UserController } from "./controllers/user.controller";
import { AuthController } from "./controllers/auth.controller";
import { UserService } from "./services/user.service";
import { AuthMiddleware } from "./middlewares/auth.middleware";
import { AuthRequest } from "./common/interface/interface";


dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

(async () => {
    try {
        await AppDataSource.initialize()
        console.log("Data Source has been initialized!")
    } catch (error) {
        console.error("Error during Data Source initialization", error)
    }
})();

app.post("/users", new UserController().addUser);

// app.get("/users", async (req: Request, res: Response) => {
//     try {
//         const includeBlocked = req.query.includeBlocked as string | undefined;

//         const users = await userController.getUser(includeBlocked);

//         res.json({
//             message: "Lấy danh sách User thành công",
//             soluong: users.length,
//             data: users,
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: "Lỗi Server" });
//     }
// });

// app.get("/users/:id", async (req: Request, res: Response) => {
//     try {
//         const id = parseInt(req.params.id);
//         const includeBlocked = req.query.includeBlocked as string | undefined;

//         const user = await userController.getUserById(id, includeBlocked);

//         res.json({
//             message: "Lấy user theo ID thành công",
//             information: user,
//         });
//     } catch (error: any) {
//         res.status(400).json({
//             message: error.message,
//         });
//     }
// });

// app.put("/users/:id", async (req: Request, res: Response) => {
//     try {
//         const id = parseInt(req.params.id);
//         const { name, email, age } = req.body;

//         const updatedUser = await userController.updateUser(id, name, email, age);

//         res.json({
//             message: "Cập nhật thông tin user thành công",
//             information: updatedUser,
//         });
//     } catch (error: any) {
//         res.status(400).json({
//             message: error.message,
//         });
//     }
// });

// app.delete("/users/:id", async (req: Request, res: Response) => {
//     try {
//         const id = parseInt(req.params.id);
//         const result = await userController.softDeleteUser(id);

//         res.json({
//             message: result.message,
//             userId: result.userId,
//         });
//     } catch (error: any) {
//         res.status(400).json({
//             message: error.message,
//         });
//     }
// });

// app.patch("/users/:id/restore", async (req: Request, res: Response) => {
//     try {
//         const id = parseInt(req.params.id);
//         const restoredUser = await userController.restoreUser(id);

//         res.json({
//             message: "Khôi phục user thành công!",
//             information: restoredUser,
//         });
//     } catch (error: any) {
//         res.status(400).json({
//             message: error.message,
//         });
//     }
// });

// app.patch("/users/:id/status", async (req: Request, res: Response) => {
//     try {
//         const id = parseInt(req.params.id);
//         const { status } = req.body;

//         const user = await userController.changeStatusUser(id, status);

//         res.json({
//             message: "Cập nhật trạng thái user thành công!",
//             information: user,
//         });
//     } catch (error: any) {
//         res.status(400).json({
//             message: error.message,
//         });
//     }
// });


// app.post("/login", async (req: Request, res: Response) => {
//     const authController = new AuthController();
//     authController.login(req, res);
// });

// app.get("/profile/:token", async (req: Request, res: Response) => {
//     try {
//         const userService = new UserService();
//         //const token = req.params.token
//         const user = await userService.findByToken({ token: req.params.token })
//         res.json({
//             message: "Cập nhật trạng thái user thành công!",
//             information: user,
//         });
//     } catch (error: any) {
//         res.status(400).json({
//             message: error.message,
//         });
//     }
// });

// app.get("/auth/profile", AuthMiddleware.verifyToken, async (req: AuthRequest, res: Response) => {
//     try {
//         const currentUser = await userController.getUserById(Number(req.userID), undefined);
//         res.json({
//             message: "Lay thong tin thanh cong",
//             userId: currentUser
//         });
//     } catch (error: any) {
//         console.log(error)
//         res.status(400).json({
//             message: error.message,
//         });
//     }
// });

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
