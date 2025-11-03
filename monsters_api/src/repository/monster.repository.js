import Database from "../core/config/db-connection.js";
import { BaseRepository } from "./base.repository.js";

export class MonsterRepository extends BaseRepository {
    static async getAll() {
        return await Database.reader.any('SELECT * FROM public.monsters ORDER BY id ASC');
    }

    static async getById(id) {
        return await Database.reader.one('SELECT * FROM public.monsters WHERE id = $1', [id]);
    }

    static async create(name, personality) {
        return await Database.writer.one(
            'INSERT INTO public.monsters (name, personality) VALUES ($1, $2) RETURNING *',
            [name, personality]
        );
    }

    static async update(id, updates) {
        const keys = Object.keys(updates);
        const values = Object.values(updates);
        const updateFields = keys.map((key, index) => `"${key}" = $${index + 1}`).join(', ');
        return await Database.writer.one(
            `UPDATE public.monsters SET ${updateFields} WHERE id = $${keys.length + 1} RETURNING *`,
            [...values, id]
        );
    }

    static async delete(id) {
        return await Database.writer.one('DELETE FROM public.monsters WHERE id = $1 RETURNING *', [id]);
    }
}


