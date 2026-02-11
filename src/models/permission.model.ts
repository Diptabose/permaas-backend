import { DbId } from "./base.model.js";

export interface PermissionTemplate<T extends DbId> {
  _id: T;
  name: string;
  description: string;
  actions: {
    _id: T;
    name: string;
    description: string;
  }[];
}
