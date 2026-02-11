import { Router } from "express";
import { SubjectController } from "#controllers/subject.controller.js"

/**
 * @swagger
 * tags:
 *   name: Application Subject
 *   description: Application Subject APIs
 */
export class SubjectRouter {
  router: Router;

  constructor(private subjectController: SubjectController) {
    this.router = Router();
    this.routes();
  }

  private routes() {
    /**
     * @swagger
     * /subject:
     *   get:
     *     summary: Application Subject health check
     *     tags: [Application Subject]
     *     responses:
     *       200:
     *         description: OK
     */
    this.router.get("/", (req, res) => {
      res.send("OK");
    });

    /**
     * @swagger
     * /subject:
     *   post:
     *     summary: Creates an application subject
     *     tags: [Application Subject]
     *     responses:
     *       200:
     *         description: OK
     */
    this.router.post("/", this.subjectController.create);
  }
}
