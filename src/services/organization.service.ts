import { IOrganization } from "#models/organization.model.js";
import { OrganizationRepository } from "#repositories/organization.repository.js";

export class OrganizationService {
  constructor(private orgRepository: OrganizationRepository) {}

  create = async (org: IOrganization) => {
    return await this.orgRepository.create(org);
  };
}
