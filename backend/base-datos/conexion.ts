
import knex from "knex";
import dotenv from "dotenv";

dotenv.config({
    path: process.env.DOTENV_CONFIG_PATH || ".env"
});

const conexion = knex({
    client: "mysql2",
    connection: {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT) || 3306,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        ssl: process.env.DB_ENABLE_SSL === "true"
            ? { rejectUnauthorized: true }
            : undefined
    },
    pool: {
        min: 0,
        max: 10
    }
});

export default conexion;
