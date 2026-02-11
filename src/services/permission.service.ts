import { PermissionRepository } from "#repositories/permission.repository.js";

export class PermissionService {
  constructor(private permissionRepository: PermissionRepository) {}

  template = async (appData: { orgId: string; appId: string }) => {
    /**
     * The template should return the list of subjects. and the list of actions each can perform.
     * For this get the applicationId, orgId and then.
     *
     * Expected Strucrture [
     *   {
     *      _id: ObjectId(),
     *      name:"Dashboard",
     *      actions:[
     *         {
     *            _id:ObjectId(),
     *            name:"action"
     *         }
     *      ]
     *   }
     * ]
     */
    const permissions = await this.permissionRepository.template(appData);
    const rows = permissions.length;
    const cols = Math.max(
      ...permissions.map((permission) => permission.actions.length),
    );

    return { template: permissions, rows, cols };
  };
}
