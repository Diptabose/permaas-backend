import { IRole, RoleDTO } from "#models/role.model.js";
import { RoleRepository } from "#repositories/role.repository.js";

export class RoleService {
  constructor(private roleRepository: RoleRepository) {}

  create = async (app: IRole<string>) => {
    const dto = new RoleDTO(app);
    return await this.roleRepository.create(dto.toMongo());
  };
}
