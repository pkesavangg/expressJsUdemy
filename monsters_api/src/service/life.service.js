import { LifeRepository } from '../repository/life.repository.js';
import { BaseService } from './base.service.js';

export class LifeService extends BaseService {
    static async getAll() {
        return await LifeRepository.getAll();
    }

    static async create(data) {
        const { monster, habitat } = data;
        return await LifeRepository.create(monster, habitat);
    }

    static async getWithConditions() {
        return await LifeRepository.getWithConditions();
    }
}


