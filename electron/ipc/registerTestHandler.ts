import { ipcMain } from "electron";
import { db } from "../database/db";
import { stats, quests, questLogs } from "../database/schema";
import { count, desc, eq, InferSelectModel, sql } from "drizzle-orm";
import { IDBrand } from "../utils/utilTypes";

export const registerTestHandlers = () => {
	ipcMain.handle("test-backend", async () => {
		return { backendEnabled: true };
	});
};
