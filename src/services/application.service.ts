import { ApplicationDTO, IApplication } from "#models/application.model.js";
import { ApplicationRepository } from "#repositories/application.repository.js";

export class ApplicationService {
  constructor(private appRepository: ApplicationRepository) {}

  create = async (app: IApplication<string>) => {
    const dto = new ApplicationDTO(app);
    return await this.appRepository.create(dto.toMongo());
  };
}
