import * as jwt from 'jsonwebtoken'
import { Request, Response, NextFunction } from 'express'
import { AuthRequest } from '../common/interface/interface'
import { permission } from 'node:process';
import { PERMISSIONS } from '../common/constant/permission.constant';



export class PermissionMiddleware {
    static verifyPermission(req: AuthRequest, res: Response, next: NextFunction) {
        const token = (req.headers['Authorization'] || req.headers['authorization']) as string
        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }

        const tokenValue = token.split(" ")[1];
        const decode = jwt.verify(tokenValue, 'TEST') as any
        if (!decode) {
            return res.status(401).json({ message: 'Failed Authenticate' });
        }
        console.log(decode)

        req.userID = decode.userID;
        

    }
}

