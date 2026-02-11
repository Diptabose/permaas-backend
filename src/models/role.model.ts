import { Types } from "mongoose";

export interface IRole<T> {
  orgId: T;
  appId: T;
  name: string;
  description: string;
}

export class RoleDTO {
  private data: IRole<string>;
  constructor(data: IRole<string>) {
    this.data = data;
  }

  toMongo(): IRole<Types.ObjectId> {
    return {
      ...this.data,
      orgId: new Types.ObjectId(this.data.orgId),
      appId: new Types.ObjectId(this.data.appId),
    };
  }
}
