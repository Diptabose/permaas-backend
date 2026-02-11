import { type Request, type Response } from "express";
import { Ok } from "../models/base.model.js";
import { UserService } from "#services/user.service.js"

export class UserController {
  constructor(private userService: UserService) {}

  create = async (req: Request, res: Response) => {
    const body = req.body;
    const userId = await this.userService.create(body);
    return res.status(200).json(
      new Ok("User created", {
        userId,
      }),
    );
  };
}
