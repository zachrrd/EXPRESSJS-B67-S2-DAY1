import {Pool} from 'pg'

export const db = new Pool({
    user: 'postgres',
    host: 'localhost',
    password: 'kirun0074',
    port: 5432,
    database: 'personal_web_db_67',
    max: 5
})