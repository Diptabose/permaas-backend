import { Router } from "express";
import { PermissionController } from "#controllers/permission.controller.js";

/**
 * @swagger
 * tags:
 *   name: Application Permissions
 *   description: Application APIs
 */
export class PermissionRouter {
  router: Router;

  constructor(private permissionController: PermissionController) {
    this.router = Router();
    this.routes();
  }

  private routes() {
    /**
     * @swagger
     * /app:
     *   get:
     *     summary: Permissions health check
     *     tags: [Application]
     *     responses:
     *       200:
     *         description: OK
     */
    this.router.get("/", (req, res) => {
      res.send("OK");
    });

    /**
     * @swagger
     * /app:
     *   post:
     *     summary:  Create an application
     *     tags: [Application]
     *     responses:
     *       200:
     *         description: OK
     */
    this.router.get("/template", this.permissionController.template);
  }
}
