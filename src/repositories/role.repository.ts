import { Model, Types } from "mongoose";
import { IRole } from "#models/role.model.js";

export class RoleRepository {
  constructor(private roleModel: Model<IRole<Types.ObjectId>>) {}

  create = async (app: IRole<Types.ObjectId>) => {
    const createdAction = await this.roleModel.create(app);
    return createdAction._id;
  };
}
