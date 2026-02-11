import { type Request, type Response } from "express";
import { Ok } from "../models/base.model.js";
import { OrganizationService } from "#services/organization.service.js"

export class OrganizationController {
  constructor(private orgService: OrganizationService) {}

  create = async (req: Request, res: Response) => {
    const body = req.body;
    const orgId = await this.orgService.create(body);
    return res.status(200).json(
      new Ok("Organization created", {
        orgId,
      }),
    );
  };
}
