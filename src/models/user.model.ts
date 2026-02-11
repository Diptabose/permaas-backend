import { Types } from "mongoose";

export interface IUser<T> {
  orgId: T;
  appId: T;
  name: string;
  email: string;
}

export class UserDTO {
  private data: IUser<string>;
  constructor(data: IUser<string>) {
    this.data = data;
  }

  toMongo(): IUser<Types.ObjectId> {
    return {
      ...this.data,
      orgId: new Types.ObjectId(this.data.orgId),
      appId: new Types.ObjectId(this.data.appId),
    };
  }
}
