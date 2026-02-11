import { Router } from "express";
import { UserController } from "#controllers/user.controller.js"

/**
 * @swagger
 * tags:
 *   name: Application User
 *   description: Application User APIs
 */
export class UserRouter {
  router: Router;

  constructor(private userController: UserController) {
    this.router = Router();
    this.routes();
  }

  private routes() {
    /**
     * @swagger
     * /user:
     *   get:
     *     summary: Application User health check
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
     * /user:
     *   post:
     *     summary:  Create an application user
     *     tags: [Application User]
     *     responses:
     *       200:
     *         description: OK
     */
    this.router.post("/", this.userController.create);
  }
}
