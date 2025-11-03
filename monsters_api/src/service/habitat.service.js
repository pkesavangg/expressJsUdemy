import pgp from 'pg-promise';
import { HabitatRepository } from '../repository/habitat.repository.js';
import { BaseService } from './base.service.js';
import { APINotFoundError } from '../core/model/error.model.js';
import { LangConfig } from '../core/config/lang.config.js';

export class HabitatService extends BaseService {
    static async getAll() {
        return await HabitatRepository.getAll();
    }

    static async getById(id) {
        try {
            return await HabitatRepository.getById(id);
        } catch (err) {
            if (err instanceof pgp.errors.QueryResultError) {
                throw new APINotFoundError(LangConfig.habitat.notFound);
            }
            throw err;
        }
    }

    static async create(data) {
        const { name, climate, temperature } = data;
        return await HabitatRepository.create(name, climate, temperature);
    }

    static async update(id, data) {
        try {
            return await HabitatRepository.update(id, data);
        } catch (err) {
            if (err instanceof pgp.errors.QueryResultError) {
                throw new APINotFoundError(LangConfig.habitat.notFound);
            }
            throw err;
        }
    }

    static async delete(id) {
        try {
            return await HabitatRepository.delete(id);
        } catch (err) {
            if (err instanceof pgp.errors.QueryResultError) {
                throw new APINotFoundError(LangConfig.habitat.notFound);
            }
            throw err;
        }
    }
}

