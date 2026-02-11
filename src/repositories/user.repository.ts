import { Model, Types } from "mongoose";
import { IUser } from "#models/user.model.js";

export class UserRepository {
  constructor(private readonly userModel: Model<IUser<Types.ObjectId>>) {}

  async create(user: IUser<Types.ObjectId>) {
    const createdUser = await this.userModel.create(user);
    return createdUser._id;
  }
}
