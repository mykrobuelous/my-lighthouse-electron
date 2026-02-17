import { ipcMain } from "electron";
import { db } from "../database/db";
import { stats, quests, questLogs, days } from "../database/schema";
import { eq } from "drizzle-orm";
import { generateID, IDBrand } from "../utils/utilTypes";
import { DayType, QuestLogType } from "../types/data.types";

export const registerDayHandler = () => {
	ipcMain.handle("get-days", async () => {
		try {
			const dayData = await db.select().from(days);
			const statData = await db.select().from(stats);
			const questLogsData = await db
				.select()
				.from(questLogs)
				.innerJoin(quests, eq(questLogs.questID, quests.id))
				.innerJoin(stats, eq(quests.statID, stats.id));

			const newDayData = dayData.map((dayItem) => {
				const dayQuestLogs = questLogsData.filter(
					(questLogsItem) => questLogsItem.questlogs.dayID === dayItem.id,
				);
				const dayStats = statData.map((statItem) => {
					const statQuestLogs = dayQuestLogs.filter((dayLogsItem) => dayLogsItem.stats.id === statItem.id);
					const totalQuests = statQuestLogs.length;
					const totalXP = statQuestLogs.reduce((acc, item) => acc + (item.quests.XPReward ?? 0), 0);

					return {
						...statItem,
						totalQuests,
						totalXP,
					};
				});
				return {
					...dayItem,
					stats: dayStats,
				};
			});
			return newDayData;
		} catch (error) {
			console.error("Error fetching quests:", error);
			return [];
		}
	});
	ipcMain.handle("get-one-day", async (event, id: IDBrand) => {
		const dayData = await db.select().from(days).where(eq(days.id, id)).limit(1);

		if (dayData.length === 0) {
			return [];
		}

		const statData = await db.select().from(stats);
		const questLogsData = await db
			.select()
			.from(questLogs)
			.where(eq(questLogs.dayID, id))
			.innerJoin(quests, eq(questLogs.questID, quests.id))
			.innerJoin(stats, eq(quests.statID, stats.id));

		const statsData = statData.map((statItem) => {
			const statQuestLogs = questLogsData.filter((dayLogsItem) => dayLogsItem.stats.id === statItem.id);
			const totalQuests = statQuestLogs.length;
			const totalXP = statQuestLogs.reduce((acc, item) => acc + (item.quests.XPReward ?? 0), 0);
			return {
				...statItem,
				totalQuests,
				totalXP,
			};
		});

		const completeDayData = {
			...dayData[0],
			stats: statsData,
		};
		return { days: completeDayData, questLogs: questLogsData };
	});
	ipcMain.handle("add-day", async (event, date: string) => {
		try {
			const values: DayType = {
				id: generateID(),
				date,
				mood: null,
				moodRemarks: "",
			};
			const result = await db.insert(days).values(values).onConflictDoNothing().returning();
			return result;
		} catch (error) {
			console.error("Error adding day:", error);
		}
	});
	ipcMain.handle("add-quest-to-day", async (event, { id, questID }: { id: IDBrand; questID: IDBrand }) => {
		try {
			const values: QuestLogType = {
				id: generateID(),
				dayID: id,
				questID,
			};
			const result = await db.insert(questLogs).values(values).returning();
			return result;
		} catch (error) {
			console.error("Error adding quest to day:", error);
			return {};
		}
	});
	ipcMain.handle(
		"update-mood",
		async (event, { id, mood, moodRemarks }: { id: IDBrand; mood: string | null; moodRemarks: string }) => {
			try {
				const result = await db.update(days).set({ mood, moodRemarks }).where(eq(days.id, id)).returning();
				return result;
			} catch (error) {
				console.error("Error updating mood:", error);
				return {};
			}
		},
	);
	ipcMain.handle("remove-quest-from-day", async (event, { questLogID }: { questLogID: IDBrand }) => {
		try {
			const result = await db.delete(questLogs).where(eq(questLogs.id, questLogID)).returning();
			return result;
		} catch (error) {
			console.error("Error removing quest from day:", error);
			return {};
		}
	});
	ipcMain.handle("remove-day", async (event, id: IDBrand) => {
		try {
			await db.delete(questLogs).where(eq(questLogs.dayID, id));
			const result = await db.delete(days).where(eq(days.id, id)).returning();
			return result;
		} catch (error) {
			console.error("Error deleting day:", error);
			return {};
		}
	});
};
