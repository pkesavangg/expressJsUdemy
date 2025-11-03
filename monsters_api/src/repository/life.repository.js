import Database from "../core/config/db-connection.js";
import { BaseRepository } from "./base.repository.js";

export class LifeRepository extends BaseRepository {
    static async getAll() {
        return await Database.reader.any('SELECT * FROM public.lives ORDER BY monster ASC');
    }

    static async create(monster, habitat) {
        return await Database.writer.one(
            'INSERT INTO public.lives (monster, habitat) VALUES ($1, $2) RETURNING *',
            [monster, habitat]
        );
    }

    static async getWithConditions() {
        return await Database.reader.any(
            'SELECT * FROM public.lives JOIN public.habitats ON habitats.name = lives.habitat'
        );
    }
}


