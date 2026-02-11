import { IUser, UserDTO } from "#models/user.model.js";
import { UserRepository } from "#repositories/user.repository.js";

export class UserService {
  constructor(private userRepository: UserRepository) {}

  create = async (app: IUser<string>) => {
    const dto = new UserDTO(app);
    return await this.userRepository.create(dto.toMongo());
  };
}
