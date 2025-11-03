import pgp from 'pg-promise';
import { MonsterRepository } from '../repository/monster.repository.js';
import { BaseService } from './base.service.js';
import { APINotFoundError } from '../core/model/error.model.js';
import { LangConfig } from '../core/config/lang.config.js';

export class MonsterService extends BaseService {
    static async getAll() {
        return await MonsterRepository.getAll();
    }

    static async getById(id) {
        try {
            return await MonsterRepository.getById(id);
        } catch (err) {
            if (err instanceof pgp.errors.QueryResultError) {
                throw new APINotFoundError(LangConfig.monster.notFound);
            }
            throw err;
        }
    }

    static async create(data) {
        const { name, personality } = data;
        return await MonsterRepository.create(name, personality);
    }

    static async update(id, data) {
        try {
            return await MonsterRepository.update(id, data);
        } catch (err) {
            if (err instanceof pgp.errors.QueryResultError) {
                throw new APINotFoundError(LangConfig.monster.notFound);
            }
            throw err;
        }
    }

    static async delete(id) {
        try {
            return await MonsterRepository.delete(id);
        } catch (err) {
            if (err instanceof pgp.errors.QueryResultError) {
                throw new APINotFoundError(LangConfig.monster.notFound);
            }
            throw err;
        }
    }
}

