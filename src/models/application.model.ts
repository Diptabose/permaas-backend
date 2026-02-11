import { Types } from "mongoose";
import { DbId } from "./base.model.js";

export interface IApplication<T extends DbId> {
  orgId: T;
  name: string;
  description: string;
  remoteUrl?: string;
}

export class ApplicationDTO {
  private data: IApplication<string>;
  constructor(data: IApplication<string>) {
    this.data = data;
  }

  toMongo(): IApplication<Types.ObjectId> {
    return {
      ...this.data,
      orgId: new Types.ObjectId(this.data.orgId),
    };
  }
}
