import { sql } from "./db.js";


const createTableQuery = `
CREATE TABLE IF NOT EXISTS seres (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255),
    specie TEXT,
    universe TEXT
);
`;


sql.query(createTableQuery)
    .then(() => {
        console.log("Tabela 'seres' criada ou já existente com sucesso no MySQL");
    })
    .catch((err) => {
        console.error("Erro ao criar a tabela no MySQL:");
        console.error(err.message);
    });