import { IAction } from "#models/action.model.js";
import { Model, Types } from "mongoose";

export class ActionRepository {
  constructor(private actionModel: Model<IAction<Types.ObjectId>>) {}

  create = async (app: IAction<Types.ObjectId>) => {
    const createdAction = await this.actionModel.create(app);
    return createdAction._id;
  };
}



/**
 * For roles.
 * We can create a role.
 * In the permissions, it  will  be having the actionId.
 * We can Ideally bring actions grouped by resource and resource sets(abac)
 * 
 * If the role's action Id has the check box , then proceed to the have a checkbox as true.
 */