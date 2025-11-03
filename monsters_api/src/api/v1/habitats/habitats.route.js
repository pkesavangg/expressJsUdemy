import { BaseController } from '../../../core/helper/base-controller.js';
import { loadJson } from '../../../core/util/common.util.js';
import { validatorMiddleware, postRequestValidator } from '../../../core/util/validator.util.js';
import { HabitatService } from '../../../service/habitat.service.js';

class HabitatController extends BaseController {
    constructor() {
        super();
    }

    initRoutes() {
        const swagger = loadJson(new URL('./habitats.swagger.json', import.meta.url));
        const requestValidator = validatorMiddleware(swagger);
        
        // Extract required fields from swagger schema for custom validation
        const habitatCreateSchema = swagger.components.schemas.HabitatCreate;
        const requiredFields = habitatCreateSchema.required || [];

        this.router.get('/', this.getAll);
        this.router.get('/:id', this.getById);
        // Use both custom validator (for required fields) and OpenAPI validator (for types/constraints)
        this.router.post('/', ...postRequestValidator(requiredFields), requestValidator.validate, this.create);
        this.router.put('/:id', requestValidator.validate, this.update);
        this.router.delete('/:id', this.delete);
    }

    async getAll(req, res, next) {
        try {
            const response = await HabitatService.getAll();
            res.status(200).json(response);
        } catch (err) {
            next(err);
        }
    }

    async getById(req, res, next) {
        try {
            const { id } = req.params;
            const response = await HabitatService.getById(id);
            res.status(200).json(response);
        } catch (err) {
            next(err);
        }
    }

    async create(req, res, next) {
        try {
            const response = await HabitatService.create(req.body);
            res.status(200).json(response);
        } catch (err) {
            next(err);
        }
    }

    async update(req, res, next) {
        try {
            const { id } = req.params;
            const response = await HabitatService.update(id, req.body);
            res.status(200).json(response);
        } catch (err) {
            next(err);
        }
    }

    async delete(req, res, next) {
        try {
            const { id } = req.params;
            await HabitatService.delete(id);
            res.status(200).json({ message: 'Habitat deleted successfully' });
        } catch (err) {
            next(err);
        }
    }
}

export default new HabitatController().router;

