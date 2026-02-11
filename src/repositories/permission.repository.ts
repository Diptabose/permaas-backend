import { Model } from "mongoose";
import { Types } from "mongoose";
import { ISubject } from "#models/subject.model.js";
import { PermissionTemplate } from "#models/permission.model.js";

export class PermissionRepository {
  constructor(private subjectModel: Model<ISubject<Types.ObjectId>>) {}

  template = async (appData: { appId: string; orgId: string }) => {
    const pipeline = [
      {
        $match: {
          orgId: new Types.ObjectId(appData.orgId),
          appId: new Types.ObjectId(appData.appId),
        },
      },
      {
        $lookup: {
          from: "actions",
          localField: "_id",
          foreignField: "subjectId",
          as: "actions",
          pipeline: [
            {
              $match: {
                orgId: new Types.ObjectId(appData.orgId),
                appId: new Types.ObjectId(appData.appId),
              },
            },
            {
              $project: {
                _id: 1,
                name: 1,
                description: 1,
              },
            },
          ],
        },
      },
      {
        $project: {
          _id: 1,
          name: 1,
          description: 1,
          actions: 1,
        },
      },
    ];
    const permissionTemplate =
      await this.subjectModel.aggregate<PermissionTemplate<Types.ObjectId>>(
        pipeline,
      );
    return permissionTemplate;
  };
}
