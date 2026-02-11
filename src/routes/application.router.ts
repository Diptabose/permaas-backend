import { Router } from "express";
import { ApplicationController } from "#controllers/application.controller.js"


/**
 * @swagger
 * tags:
 *   name: Application
 *   description: Application APIs
 */
export class ApplicationRouter {
  router: Router;

  constructor(private appController: ApplicationController) {
    this.router = Router();
    this.routes();
  }

  private routes() {
    /**
     * @swagger
     * /app:
     *   get:
     *     summary: Application health check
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
    this.router.post("/", this.appController.create);
  }
}
