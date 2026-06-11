import { fastify } from 'fastify';
import { DatabaseMYSQL } from './database-mysql.js';
import 'dotenv/config';
const { PORT } = process.env;

console.log('Variáveis de ambiente carregadas:', { PORT });

const server = fastify();

server.get('/', async (request, reply) => {
    return { message: 'Criador de Seres Místicos' };
});





const database = new DatabaseMYSQL();




server.post("/seres", async (request, reply) => {
    const { name, specie, universe } = request.body;
    await database.create({
        name,
        specie,
        universe
    });
    console.log(await database.list());
    return reply.status(201).send();
})



server.get("/seres",  async (request) => {
    const search = request.query.search;
    console.log(search);
    const seres = await database.list(search);
    return seres
})




server.put("/seres/:id", async (request, reply) => {

    const seresId = request.params.id;
    const { name, specie, universe } = request.body;

    const seres = await database.update(seresId, {
        name,
        specie,
        universe,
    });

    return reply.status(204).send();
})



server.delete("/seres/:id", async (request, reply) => {
    const seresId = request.params.id;
    await database.delete(seresId);
    return reply.status(204).send();
})

server.listen({port:PORT}, (err, address) => {
    if (err) {
        console.error(err);
        process.exit(1);
    }
    console.log(`Servidor rodando em ${address}`);
});