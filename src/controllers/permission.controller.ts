import { type Request, type Response } from "express";
import { PermissionService } from "#services/permission.service.js";
import { Ok } from "#models/base.model.js";

export class PermissionController {
  constructor(private permissionService: PermissionService) {}

  template = async (req: Request, res: Response) => {
    const appData = {
      orgId: req.headers.orgid as string,
      appId: req.headers.appid as string,
    };

    const template = await this.permissionService.template(appData);
    return res.status(200).json(new Ok("Template Generated", template));
  };

  // Deprecate swagger.
}
