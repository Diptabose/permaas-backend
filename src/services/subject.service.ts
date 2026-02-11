import { SubjectRepository } from "#repositories/subject.repository.js"
import { ISubject, SubjectDTO } from "#models/subject.model.js"


export class SubjectService {
  constructor(private subjectRepository: SubjectRepository) {}

  create = async (app: ISubject<string>) => {
    const dto = new SubjectDTO(app);
    return await this.subjectRepository.create(dto.toMongo());
  };
}
