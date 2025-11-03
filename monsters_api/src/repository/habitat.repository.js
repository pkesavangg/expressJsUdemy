import Database from "../core/config/db-connection.js";
import { BaseRepository } from "./base.repository.js";

export class HabitatRepository extends BaseRepository {
    static async getAll() {
        return await Database.reader.any('SELECT * FROM public.habitats ORDER BY id ASC');
    }

    static async getById(id) {
        return await Database.reader.one('SELECT * FROM public.habitats WHERE id = $1', [id]);
    }

    static async create(name, climate, temperature) {
        return await Database.writer.one(
            'INSERT INTO public.habitats (name, climate, temperature) VALUES ($1, $2, $3) RETURNING *',
            [name, climate, temperature]
        );
    }

    static async update(id, updates) {
        const keys = Object.keys(updates);
        const values = Object.values(updates);
        const updateFields = keys.map((key, index) => `"${key}" = $${index + 1}`).join(', ');
        return await Database.writer.one(
            `UPDATE public.habitats SET ${updateFields} WHERE id = $${keys.length + 1} RETURNING *`,
            [...values, id]
        );
    }

    static async delete(id) {
        return await Database.writer.one('DELETE FROM public.habitats WHERE id = $1 RETURNING *', [id]);
    }
}


