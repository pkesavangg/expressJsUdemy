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
        console.log(swagger,'requestValidator');
        // Extract required fields from swagger schema for custom validation
        this.router.post('/create', requestValidator.validate, this.create);
        this.router.get('/', this.getAll);
        this.router.get('/:id', requestValidator.validate, this.getById);
        // Use both custom validator (for required fields) and OpenAPI validator (for types/constraints)
        this.router.put('/:id', requestValidator.validate, this.update);
        this.router.delete('/:id', requestValidator.validate, this.delete);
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

