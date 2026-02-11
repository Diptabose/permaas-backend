import { ActionRepository } from "#repositories/action.repository.js";
import { ActionDTO, IAction } from "#models/action.model.js";

export class ActionService {
  constructor(private actionRepository: ActionRepository) {}

  create = async (app: IAction<string>) => {
    const dto = new ActionDTO(app);
    return await this.actionRepository.create(dto.toMongo());
  };
}
