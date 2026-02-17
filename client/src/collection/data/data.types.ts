import type { IDBrand } from '@/shared/types/utilTypes';
import type { ColorWheelKey } from '../constants/COLOR_WHEEL';
/* ===================================================================== */
/*
🧾 DATA TYPES - Data Types for the whole application.
📚 CONTENT
    1. 
*/

export type DayType = {
     id: IDBrand;
     milestoneID: IDBrand;
     date: string;
     mood: MoodType | null;
     moodRemarks: string;
     stats: (StatType & { totalQuests: number; totalXP: number })[];
};

export type DayStatsTotalType = DayType & StatsTotalType[];

export type MoodType = 'Terrible' | 'Sad' | 'Neutral' | 'Happy' | 'Amazing';

export type StatType = {
     id: IDBrand;
     name: string;
     abv: string;
     description: string;
     motivationQuote: string;
     color: ColorWheelKey;
};

export type StatsTotalType = StatType & {
     totalXP: number;
     totalQuests: number;
};

export type QuestType = {
     id: IDBrand;
     statID: IDBrand;
     name: string;
     difficulty: DifficultyType;
     XPReward: number;
     active: boolean;
};

export type TotalQuestType = {
     quests: QuestType;
     stats: StatType;
     totalQuests: number;
};

export type QuestStatsJoinType = {
     quests: QuestType;
     stats: StatType;
};

export type InputQuestType = Pick<QuestType, 'name' | 'difficulty' | 'XPReward' | 'statID'>;

export type DifficultyType = 'Light' | 'Easy' | 'Medium' | 'Hard' | 'Extreme';

export type QuestLogType = {
     id: IDBrand;
     dayID: IDBrand;
     questID: IDBrand;
};

export type CompleteQuestLogsType = {
     questlogs: QuestLogType;
     quests: QuestType;
     stats: StatType;
};
