import "dotenv/config";

export default {
  schema: "./dist/models/User.js",
  out: "./drizzle",               
  dialect: "postgresql",                   
  dbCredentials: {
    host: process.env.POSTGRES_HOST!,
    port: Number(process.env.POSTGRES_PORT!),
    user: process.env.POSTGRES_USER!,
    password: process.env.POSTGRES_PASSWORD!,
    database: process.env.POSTGRES_DB!,
    ssl: false,
  },
};
