import type {
     DayStatsTotalType,
     DayType,
     QuestLogType,
     QuestStatsJoinType,
     StatsTotalType,
} from '@/collection/data/data.types';
import type { IDBrand } from './utilTypes';

declare global {
     interface Window {
          api: {
               getQuests: () => Promise<QuestStatsJoinType[]>;
               getStats: () => Promise<StatsTotalType[]>;
               getOneQuest: (id: IDBrand) => Promise<TotalQuestType>;
               getTotalQuests: () => Promise<TotalQuestType[]>;
               getDays: () => Promise<DayStatsTotalType[]>;
               getOneDay: (id: IDBrand) => Promise<{
                    days: DayStatsTotalType;
                    questLogs: CompleteQuestLogsType[];
               }>;
               getTestBackend: () => Promise<{ backendEnabled: boolean }>;
               addQuest: (body: InputQuestType) => Promise<QuestType>;
               toggleActiveQuest: (id: IDBrand, active: boolean) => Promise<QuestType>;
               updateQuest: (id: IDBrand, body: InputQuestType) => Promise<QuestType>;
               addDay: (date: string) => Promise<DayType>;
               addQuestToDay: (id: IDBrand, questID: IDBrand) => Promise<DayType>;
               updateMood: (id: IDBrand, mood: string, moodRemarks: string) => Promise<DayType>;
               removeQuestFromDay: (questLogID: IDBrand) => Promise<QuestLogType>;
               removeDay: (id: IDBrand) => Promise<DayType>;
          };
     }
}

export {};
