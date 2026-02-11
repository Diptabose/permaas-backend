import { Router } from "express";
import { ActionController } from "#controllers/action.controller.js";

/**
 * @swagger
 * tags:
 *   name: Resource Action
 *   description: Application User APIs
 */
export class ActionRouter {
  router: Router;

  constructor(private actionController: ActionController) {
    this.router = Router();
    this.routes();
  }

  private routes() {
    /**
     * @swagger
     * /action:
     *   get:
     *     summary: Resource action health check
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
     *     summary: Create an resource action
     *     tags: [Application User]
     *     responses:
     *       200:
     *         description: OK
     */
    this.router.post("/", this.actionController.create);
  }
}
