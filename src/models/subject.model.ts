import { Types } from "mongoose";
export interface ISubject<T> {
  orgId: T;
  appId: T;
  name: string;
  description: string;
}

export class SubjectDTO {
  private data: ISubject<string>;
  constructor(data: ISubject<string>) {
    this.data = data;
  }

  toMongo(): ISubject<Types.ObjectId> {
    return {
      ...this.data,
      orgId: new Types.ObjectId(this.data.orgId),
      appId: new Types.ObjectId(this.data.appId),
    };
  }
}
