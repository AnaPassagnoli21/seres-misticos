import { randomUUID } from "node:crypto";
import { sql } from "./db.js";

export class DatabaseMYSQL {


    async list(search) {
        let seres;

        if (search) {


        [seres] = await sql.execute(
            'SELECT * FROM seres WHERE name LIKE ?',
            [`%${search}%`]
        );
        } else {
            [seres] = await sql.execute('SELECT * FROM seres');
        }

        return seres;
    }


    async create(seres) {
        const seresId = randomUUID();
        const { name, specie, universe } = seres;


        await sql.execute(
            'INSERT INTO videos (id, name, specie, universe) VALUES (?, ?, ?, ?)',
            [seresId, name, specie, universe]
        );
    }


    async update(id, seres) {
        const { name, specie, universe } = seres;
        await sql.execute(
            'UPDATE seres SET name = ?, specie = ?, universe = ? WHERE id = ?',
            [name, specie, universe, id]
        );
    }


    async delete(id) {
        await sql.execute('DELETE FROM seres WHERE id = ?', [id]);
    }
}