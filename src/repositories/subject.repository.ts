import { Model, Types } from "mongoose";
import { ISubject } from "#models/subject.model.js"

export class SubjectRepository {
  constructor(private subjectModel: Model<ISubject<Types.ObjectId>>) {}

  create = async (app: ISubject<Types.ObjectId>) => {
    const createdSubject = await this.subjectModel.create(app);
    return createdSubject._id;
  };
}
