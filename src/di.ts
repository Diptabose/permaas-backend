import { createContainer, asClass, InjectionMode, asValue } from "awilix";
import { ApplicationRouter } from "#routers/application.router.js";
import { ApplicationController } from "#controllers/application.controller.js";
import { ApplicationService } from "#services/application.service.js";
import { ApplicationRepository } from "#repositories/application.repository.js";
import { OrganizationController } from "#controllers/organization.controller.js";
import { OrganizationRepository } from "#repositories/organization.repository.js";
import { OrganizationRouter } from "#routers/organization.router.js";
import { OrganizationService } from "#services/organization.service.js";
import { SubjectController } from "#controllers/subject.controller.js";
import { SubjectRepository } from "#repositories/subject.repository.js";
import { SubjectRouter } from "#routers/subject.router.js";
import { SubjectService } from "#services/subject.service.js";
import { UserRouter } from "#routers/user.router.js";
import { UserController } from "#controllers/user.controller.js";
import { UserRepository } from "#repositories/user.repository.js";
import { UserService } from "#services/user.service.js";
import { UserModel } from "#schemas/user.schema.js";
import { SubjectModel } from "#schemas/subject.schema.js";
import { ApplicationModel } from "#schemas/application.schema.js";
import { OrganizationModel } from "#schemas/organization.schema.js";
import { RoleRouter } from "#routers/role.router.js";
import { RoleController } from "#controllers/role.controller.js";
import { RoleService } from "#services/role.service.js";
import { RoleModel } from "#schemas/role.schema.js";
import { RoleRepository } from "#repositories/role.repository.js";
import { ActionRouter } from "#routers/action.router.js";
import { ActionController } from "#controllers/action.controller.js";
import { ActionService } from "#services/action.service.js";
import { ActionRepository } from "#repositories/action.repository.js";
import { ActionModel } from "#schemas/action.schema.js";
import { PermissionRouter } from "#routers/permission.router.js";
import { PermissionController } from "#controllers/permission.controller.js";
import { PermissionService } from "#services/permission.service.js";
import { PermissionRepository } from "#repositories/permission.repository.js";

const container = createContainer({
  injectionMode: InjectionMode.CLASSIC,
  strict: true,
});

container.register({
  // Org dependencies
  orgRouter: asClass(OrganizationRouter).singleton(),
  orgController: asClass(OrganizationController).singleton(),
  orgService: asClass(OrganizationService).singleton(),
  orgRepository: asClass(OrganizationRepository).singleton(),
  orgModel: asValue(OrganizationModel),

  // Application dependencies
  appRouter: asClass(ApplicationRouter).singleton(),
  appController: asClass(ApplicationController).singleton(),
  appService: asClass(ApplicationService).singleton(),
  appRepository: asClass(ApplicationRepository).singleton(),
  appModel: asValue(ApplicationModel),

  // Subject Dependencies
  subjectRouter: asClass(SubjectRouter).singleton(),
  subjectController: asClass(SubjectController).singleton(),
  subjectService: asClass(SubjectService).singleton(),
  subjectRepository: asClass(SubjectRepository).singleton(),
  subjectModel: asValue(SubjectModel),

  // User Dependencies
  userRouter: asClass(UserRouter).singleton(),
  userController: asClass(UserController).singleton(),
  userService: asClass(UserService).singleton(),
  userRepository: asClass(UserRepository).singleton(),
  userModel: asValue(UserModel),

  actionRouter: asClass(ActionRouter).singleton(),
  actionController: asClass(ActionController).singleton(),
  actionService: asClass(ActionService).singleton(),
  actionRepository: asClass(ActionRepository).singleton(),
  actionModel: asValue(ActionModel),

  // Role Dependencies
  roleRouter: asClass(RoleRouter).singleton(),
  roleController: asClass(RoleController).singleton(),
  roleService: asClass(RoleService).singleton(),
  roleRepository: asClass(RoleRepository).singleton(),
  roleModel: asValue(RoleModel),

  permissionRouter: asClass(PermissionRouter).singleton(),
  permissionController: asClass(PermissionController).singleton(),
  permissionService: asClass(PermissionService).singleton(),
  permissionRepository: asClass(PermissionRepository).singleton(),
});

export default container;
