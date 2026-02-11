import { Types } from "mongoose";

export interface IAction<T> {
  orgId: T;
  appId: T;
  subjectId: T;
  name: string;
  email: string;
}

export class ActionDTO {
  private data: IAction<string>;
  constructor(data: IAction<string>) {
    this.data = data;
  }

  toMongo(): IAction<Types.ObjectId> {
    return {
      ...this.data,
      orgId: new Types.ObjectId(this.data.orgId),
      appId: new Types.ObjectId(this.data.appId),
      subjectId: new Types.ObjectId(this.data.subjectId),
    };
  }
}
