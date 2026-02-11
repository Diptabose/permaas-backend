import { Router } from "express";
import { RoleController } from "#controllers/role.controller.js";

/**
 * @swagger
 * tags:
 *   name: Application Roles
 *   description: Roles defined in the application
 */
export class RoleRouter {
  router: Router;

  constructor(private roleController: RoleController) {
    this.router = Router();
    this.routes();
  }

  private routes() {
    /**
     * @swagger
     * /action:
     *   get:
     *     summary: Application roles health check
     *     tags: [Application User]
     *     responses:
     *       200:
     *         description: OK
     */
    this.router.get("/", (req, res) => {
      res.send("OK");
    });

    /**
     * @swagger
     * /action:
     *   post:
     *     summary: Create an application role
     *     tags: [Application User]
     *     responses:
     *       200:
     *         description: OK
     */
    this.router.post("/", this.roleController.create);
  }
}
