import { Router } from "express";
import {OrganizationController} from "#controllers/organization.controller.js"

/**
 * @swagger
 * tags:
 *   name: Organization
 *   description: Organization APIs
 */
export class OrganizationRouter {
  router: Router;

  constructor(private orgController: OrganizationController) {
    this.router = Router();
    this.routes();
  }

  private routes() {
    /**
     * @swagger
     * /org:
     *   get:
     *     summary: Organization health check
     *     tags: [Organization]
     *     responses:
     *       200:
     *         description: OK
     */
    this.router.get("/", (req, res) => {
      res.send("OK");
    });

    /**
     * @swagger
     * /org:
     *   post:
     *     summary: Creates an organization
     *     tags: [Organization]
     *     responses:
     *       200:
     *         description: OK
     */
    this.router.post("/", this.orgController.create);
  }
}
