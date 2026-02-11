import { type Request, type Response } from "express";
import { Ok } from "#models/base.model.js";
import { RoleService } from "#services/role.service.js";

export class RoleController {
  constructor(private roleService: RoleService) {}

  create = async (req: Request, res: Response) => {
    const body = req.body;
    const roleId = await this.roleService.create(body);
    return res.status(200).json(
      new Ok("Role created", {
        roleId,
      }),
    );
  };
}
