import express from "express";
import cors from "cors";
import { connectDB } from "./db.js";
import { registerGracefulShutdown } from "./shutdown.js";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger.js";
import { loadEnvFile } from "process";
import { OrganizationRouter } from "#routers/organization.router.js";
import { OrganizationModel } from "#schemas/organization.schema.js";
import { ApplicationModel } from "#schemas/application.schema.js";
import { SubjectRouter } from "#routers/subject.router.js";
import { ApplicationRouter } from "#routers/application.router.js";
import { UserRouter } from "#routers/user.router.js";
import { RoleRouter } from "#routers/role.router.js";
import { UserModel } from "#schemas/user.schema.js";
import { RoleModel } from "#schemas/role.schema.js";
import { ActionModel } from "#schemas/action.schema.js";
import container from "./di.js";
import { SubjectModel } from "#schemas/subject.schema.js";
import { ActionRouter } from "#routers/action.router.js";
import { PermissionRouter } from "#routers/permission.router.js";

loadEnvFile();
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "*",
  }),
);

const version = "/api/v1";

const getpath = (route: string) => `${version}/${route}`;

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(
  getpath("org"),
  container.resolve<OrganizationRouter>("orgRouter").router,
);
app.use(
  getpath("app"),
  container.resolve<ApplicationRouter>("appRouter").router,
);
app.use(
  getpath("subject"),
  container.resolve<SubjectRouter>("subjectRouter").router,
);
app.use(getpath("user"), container.resolve<UserRouter>("userRouter").router);
app.use(getpath("role"), container.resolve<RoleRouter>("roleRouter").router);
app.use(
  getpath("action"),
  container.resolve<ActionRouter>("actionRouter").router,
);
app.use(
  getpath("permission"),
  container.resolve<PermissionRouter>("permissionRouter").router,
);

app.use((err, req, res, next) => {
  console.error(err.stack); // Log the error stack for debugging
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  res.status(statusCode).json({
    status: "error",
    message: message,
  });
});

app.listen(5000, async () => {
  registerGracefulShutdown();
  await connectDB(process.env.MONOGO_CONNECTION_URI!);

  // Work on the instances from the DI service
  await container.resolve<typeof OrganizationModel>("orgModel").syncIndexes();
  await container.resolve<typeof ApplicationModel>("appModel").syncIndexes();
  await container.resolve<typeof UserModel>("userModel").syncIndexes();
  await container.resolve<typeof RoleModel>("roleModel").syncIndexes();
  await container.resolve<typeof ActionModel>("actionModel").syncIndexes();
  await container.resolve<typeof SubjectModel>("subjectModel").syncIndexes();
  console.log("Express server listening on Port", 5000);
});
