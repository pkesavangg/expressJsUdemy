import { BaseController } from '../../../core/helper/base-controller.js';
import { loadJson } from '../../../core/util/common.util.js';
import { validatorMiddleware, postRequestValidator } from '../../../core/util/validator.util.js';
import { LifeService } from '../../../service/life.service.js';

class LifeController extends BaseController {
    constructor() {
        super();
    }

    initRoutes() {
        const swagger = loadJson(new URL('./lives.swagger.json', import.meta.url));
        const requestValidator = validatorMiddleware(swagger);
        
        // Extract required fields from swagger schema for custom validation
        const lifeCreateSchema = swagger.components.schemas.LifeCreate;
        const requiredFields = lifeCreateSchema.required || [];

        this.router.get('/', this.getAll);
        this.router.get('/conditions', this.getWithConditions);
        // Use both custom validator (for required fields) and OpenAPI validator (for types/constraints)
        this.router.post('/', ...postRequestValidator(requiredFields), requestValidator.validate, this.create);
    }

    async getAll(req, res, next) {
        try {
            const response = await LifeService.getAll();
            res.status(200).json(response);
        } catch (err) {
            next(err);
        }
    }

    async getWithConditions(req, res, next) {
        try {
            const response = await LifeService.getWithConditions();
            res.status(200).json(response);
        } catch (err) {
            next(err);
        }
    }

    async create(req, res, next) {
        try {
            const response = await LifeService.create(req.body);
            res.status(200).json(response);
        } catch (err) {
            next(err);
        }
    }
}

export default new LifeController().router;

