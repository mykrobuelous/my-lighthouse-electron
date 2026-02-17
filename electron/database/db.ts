import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import path from "path";
import * as schema from "./schema";

const dbPath = path.join(__dirname, "../../../electron/database/database.sqlite");

const client = createClient({
	url: `file:${dbPath}`,
});

export const db = drizzle(client, { schema });
