import { ipcMain } from "electron";
import { db } from "../database/db";
import { stats, quests, questLogs } from "../database/schema";
import { count, desc, eq, InferSelectModel, sql } from "drizzle-orm";
import { generateID, IDBrand } from "../utils/utilTypes";
import { InputQuestType, QuestType } from "../types/data.types";

export const registerQuestHandlers = () => {
	ipcMain.handle("get-quests", async () => {
		try {
			const rows = await db
				.select()
				.from(quests)
				.innerJoin(stats, eq(stats.id, quests.statID))
				.orderBy(stats.id, quests.name);

			return rows;
		} catch (error) {
			console.error("Error fetching quests:", error);
			return [];
		}
	});
	ipcMain.handle("get-one-quest", async (event, id: IDBrand) => {
		try {
			const row = await db
				.select({
					quests: quests,
					stats: stats,
					totalQuests: sql<number>`cast(count(${questLogs.id}) as int)`,
				})
				.from(quests)
				.leftJoin(stats, eq(quests.statID, stats.id))
				.leftJoin(questLogs, eq(questLogs.questID, quests.id))
				.where(eq(quests.id, id))
				.groupBy(quests.id, stats.id);

			return row[0] ?? {};
		} catch (error) {
			console.error("Error fetching quests:", error);
			return {};
		}
	});
	ipcMain.handle("get-quest-totals", async () => {
		try {
			const rows = await db
				.select({ quests, stats, totalQuests: count(questLogs.id) })
				.from(quests)
				.innerJoin(questLogs, eq(quests.id, questLogs.questID))
				.innerJoin(stats, eq(quests.statID, stats.id))
				.groupBy(quests.id, stats.id)
				.orderBy(desc(count(questLogs.id)));
			return rows;
		} catch (error) {
			console.error("Error fetching quests:", error);
			return [];
		}
	});
	ipcMain.handle("add-quest", async (event, body: InputQuestType) => {
		try {
			const { name, difficulty, XPReward, statID } = body;

			const values: QuestType = {
				id: generateID(),
				statID,
				name,
				difficulty,
				XPReward,
				active: true,
			};

			const result = await db.insert(quests).values(values).onConflictDoNothing().returning();
			return result;
		} catch (error) {
			console.error("Error adding quest:", error);
			return {};
		}
	});
	ipcMain.handle("toggle-active-quest", async (event, { id, active }: { id: IDBrand; active: boolean }) => {
		try {
			const result = await db.update(quests).set({ active }).where(eq(quests.id, id)).returning();
			return result;
		} catch (error) {
			console.error("Error toggling quest active state:", error);
			return {};
		}
	});
	ipcMain.handle("update-quest", async (event, { id, body }: { id: IDBrand; body: InputQuestType }) => {
		try {
			const { name, difficulty, XPReward, statID } = body;
			const result = await db
				.update(quests)
				.set({ name, statID, difficulty, XPReward })
				.where(eq(quests.id, id))
				.returning();
			return result;
		} catch (error) {
			console.error("Error updating quest:", error);
			return {};
		}
	});
};
