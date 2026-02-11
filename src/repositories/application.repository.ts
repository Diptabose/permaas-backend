import { IApplication } from "#models/application.model.js"
import { Model, Types } from "mongoose";

export class ApplicationRepository {
  constructor(private appModel: Model<IApplication<Types.ObjectId>>) {}

  create = async (app: IApplication<Types.ObjectId>) => {
    const createdApp = await this.appModel.create(app);
    return createdApp._id;
  };
}
