import { Model } from "mongoose";
import { IOrganization } from "#models/organization.model.js"

export class OrganizationRepository {
  constructor(private orgModel: Model<IOrganization>) {}
  create = async (org: IOrganization) => {
    const createdOrg = await this.orgModel.create(org);
    return createdOrg._id;
  };
}
