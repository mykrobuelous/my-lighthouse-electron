import { contextBridge, ipcRenderer } from "electron";
import { IDBrand } from "./utils/utilTypes";
import { InputQuestType } from "./types/data.types";

contextBridge.exposeInMainWorld("api", {
	getQuests: () => ipcRenderer.invoke("get-quests"),
	getStats: () => ipcRenderer.invoke("get-stats"),
	getOneQuest: (id: IDBrand) => ipcRenderer.invoke("get-one-quest", id),
	getTotalQuests: () => ipcRenderer.invoke("get-quest-totals"),
	getDays: () => ipcRenderer.invoke("get-days"),
	getOneDay: (id: IDBrand) => ipcRenderer.invoke("get-one-day", id),
	getTestBackend: () => ipcRenderer.invoke("test-backend"),
	addQuest: (body: InputQuestType) => ipcRenderer.invoke("add-quest", body),
	toggleActiveQuest: (id: IDBrand, active: boolean) => ipcRenderer.invoke("toggle-active-quest", { id, active }),
	updateQuest: (id: IDBrand, body: InputQuestType) => ipcRenderer.invoke("update-quest", { id, body }),
	addDay: (date: string) => ipcRenderer.invoke("add-day", date),
	addQuestToDay: (id: IDBrand, questID: IDBrand) => ipcRenderer.invoke("add-quest-to-day", { id, questID }),
	updateMood: (id: IDBrand, mood: string, moodRemarks: string) =>
		ipcRenderer.invoke("update-mood", { id, mood, moodRemarks }),
	removeQuestFromDay: (questLogID: IDBrand) => ipcRenderer.invoke("remove-quest-from-day", { questLogID }),
	removeDay: (id: IDBrand) => ipcRenderer.invoke("remove-day", id),
});
