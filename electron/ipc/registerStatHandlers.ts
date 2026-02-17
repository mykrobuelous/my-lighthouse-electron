import { ipcMain } from "electron";
import { db } from "../database/db";
import { stats, quests, questLogs } from "../database/schema";
import { eq } from "drizzle-orm";

export const registerStatHandlers = () => {
	ipcMain.handle("get-stats", async () => {
		try {
			const statData = await db.select().from(stats);
			const questXPData = await Promise.all(
				statData.map(async (statItem) => {
					const questsForStat = await db
						.select()
						.from(questLogs)
						.innerJoin(quests, eq(quests.id, questLogs.questID))
						.where(eq(quests.statID, statItem.id));
					const totalXP = questsForStat.reduce((acc, item) => acc + (item.quests.XPReward ?? 0), 0);
					return {
						...statItem,
						totalXP,
						totalQuests: questsForStat.length,
					};
				}),
			);
			return questXPData;
		} catch (error) {
			console.error("Error fetching quests:", error);
			return [];
		}
	});
};
