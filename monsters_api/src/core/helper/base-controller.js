import { Router } from "express";

// Base route controller to handle all the route initialization and methods for reuse
export class BaseController {

    constructor() {
        this.router = Router();
        this.initRoutes();
    }

    initRoutes() {
        throw new Error("initRoutes method should be implemented in extended class")
    }

}


