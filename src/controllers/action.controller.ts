import { type Request, type Response } from "express";
import { Ok } from "#models/base.model.js";
import { ActionService } from "#services/action.service.js";

export class ActionController {
  constructor(private actionService: ActionService) {}

  create = async (req: Request, res: Response) => {
    const body = req.body;
    const actionId = await this.actionService.create(body);
    return res.status(200).json(
      new Ok("Action created", {
        actionId,
      }),
    );
  };
}
