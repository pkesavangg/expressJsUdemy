import { BaseController } from '../../../core/helper/base-controller.js';
import { loadJson } from '../../../core/util/common.util.js';
import { validatorMiddleware, postRequestValidator } from '../../../core/util/validator.util.js';
import { MonsterService } from '../../../service/monster.service.js';

class MonsterController extends BaseController {
    constructor() {
        super();
    }

    initRoutes() {
        const swagger = loadJson(new URL('./monsters.swagger.json', import.meta.url));
        const requestValidator = validatorMiddleware(swagger);
        
        // Extract required fields from swagger schema for custom validation
        const monsterCreateSchema = swagger.components.schemas.MonsterCreate;
        const requiredFields = monsterCreateSchema.required || [];

        this.router.get('/', this.getAll);
        this.router.get('/:id', this.getById);
        // Use both custom validator (for required fields) and OpenAPI validator (for types/constraints)
        this.router.post('/', ...postRequestValidator(requiredFields), requestValidator.validate, this.create);
        this.router.put('/:id', requestValidator.validate, this.update);
        this.router.delete('/:id', this.delete);
    }

    async getAll(req, res, next) {
        try {
            const response = await MonsterService.getAll();
            res.status(200).json(response);
        } catch (err) {
            next(err);
        }
    }

    async getById(req, res, next) {
        try {
            const { id } = req.params;
            const response = await MonsterService.getById(id);
            res.status(200).json(response);
        } catch (err) {
            next(err);
        }
    }

    async create(req, res, next) {
        try {
            const response = await MonsterService.create(req.body);
            res.status(200).json(response);
        } catch (err) {
            next(err);
        }
    }

    async update(req, res, next) {
        try {
            const { id } = req.params;
            const response = await MonsterService.update(id, req.body);
            res.status(200).json(response);
        } catch (err) {
            next(err);
        }
    }

    async delete(req, res, next) {
        try {
            const { id } = req.params;
            await MonsterService.delete(id);
            res.status(200).json({ message: 'Monster deleted successfully' });
        } catch (err) {
            next(err);
        }
    }
}

export default new MonsterController().router;

