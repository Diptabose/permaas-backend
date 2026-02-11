import { type Request, type Response } from "express";
import { Ok } from "../models/base.model.js";
import { SubjectService } from "#services/subject.service.js"

export class SubjectController {
  constructor(private subjectService: SubjectService) {}

  create = async (req: Request, res: Response) => {
    const body = req.body;
    const subjectId = await this.subjectService.create(body);
    return res.status(200).json(
      new Ok("Application subject created", {
        subjectId,
      }),
    );
  };
}
