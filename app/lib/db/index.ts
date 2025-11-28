//import { drizzle } from 'drizzle-orm/libsql';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import env  from '../env';
import * as schema from './schema'
// You can specify any property from the libsql connection options
// const db = drizzle({ 
//   connection: { 
//     url: env.TURSO_DATABASE_URL!, 
//     authToken: env.NODE_ENV === "development" ? undefined : env.TURSO_AUTH_TOKEN!
//   },
//   casing: "snake_case",
//   schema,
// });

const pool = new Pool({
  connectionString: env.POSTGRESQL_DATABASE_URL,
});

const db = drizzle(pool, { 
  schema,
  casing: "snake_case",
});

export default db