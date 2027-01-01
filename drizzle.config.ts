import {defineConfig} from "drizzle-kit"

const url= process.env.DATABASE_URL
if(!url){
    throw new Error("Database url is not exist")
}

export default defineConfig({
    out: "./drizzle",
    schema: "./src/db/schema",
    dialect: "postgresql",
    dbCredentials:{url},
})