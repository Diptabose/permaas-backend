import { type Request, type Response } from "express";
import { Ok } from "#models/base.model.js";
import { ApplicationService } from "#services/application.service.js"

export class ApplicationController {
  constructor(private appService: ApplicationService) {}

  create = async (req: Request, res: Response) => {
    const body = req.body;
    const appId = await this.appService.create(body);
    return res.status(200).json(
      new Ok("Application created", {
        appId,
      }),
    );
  };
}
