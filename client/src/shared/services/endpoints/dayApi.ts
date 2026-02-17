import {
     type QuestLogType,
     type CompleteQuestLogsType,
     type DayStatsTotalType,
     type DayType,
     type MoodType,
} from '@/collection/data/data.types';
import { api } from '../api';
import type { IDBrand } from '@/shared/types/utilTypes';

export const dayApi = api.injectEndpoints({
     endpoints: (build) => ({
          getDays: build.query<DayStatsTotalType[], void>({
               queryFn: async () => {
                    const data = await window.api.getDays();
                    return { data };
               },
               providesTags: [{ type: 'Days', id: 'LIST' }],
          }),
          getOneDay: build.query<
               {
                    days: DayStatsTotalType;
                    questLogs: CompleteQuestLogsType[];
               },
               IDBrand
          >({
               queryFn: async (id) => {
                    const data = await window.api.getOneDay(id);
                    return { data };
               },
               providesTags: (_result, _error, ID) => {
                    return [{ type: 'Day', id: ID }];
               },
          }),
          addDay: build.mutation<DayType, { date: string }>({
               queryFn: async (body) => {
                    const data = await window.api.addDay(body.date);
                    return { data };
               },
               invalidatesTags: [
                    { type: 'Days', id: 'LIST' },
                    { type: 'Stats', id: 'LIST' },
                    { type: 'Quests', id: 'LIST' },
                    { type: 'Quest', id: 'LIST' },
               ],
          }),
          addQuestToDay: build.mutation<DayType, { id: IDBrand; questID: IDBrand }>({
               queryFn: async (body) => {
                    const data = await window.api.addQuestToDay(body.id, body.questID);
                    return { data };
               },
               invalidatesTags: (_result, _error, { id }) => {
                    return [
                         { type: 'Day', id },
                         { type: 'Days', id: 'LIST' },
                         { type: 'Stats', id: 'LIST' },
                         { type: 'Quests', id: 'LIST' },
                         { type: 'Quest', id: 'LIST' },
                    ];
               },
          }),
          updateMoodForDay: build.mutation<
               DayType,
               { dayID: IDBrand; mood: MoodType; moodRemarks: string }
          >({
               queryFn: async (body) => {
                    const data = await window.api.updateMood(
                         body.dayID,
                         body.mood,
                         body.moodRemarks
                    );
                    return { data };
               },
               invalidatesTags: (_result, _error, { dayID }) => {
                    return [
                         { type: 'Day', id: dayID },
                         { type: 'Days', id: 'LIST' },
                    ];
               },
          }),
          removeQuestFromDay: build.mutation<QuestLogType, { dayID: IDBrand; questLogID: IDBrand }>(
               {
                    queryFn: async (body) => {
                         const data = await window.api.removeQuestFromDay(body.questLogID);
                         return { data };
                    },
                    invalidatesTags: (_result, _error, { dayID }) => {
                         return [
                              { type: 'Day', dayID },
                              { type: 'Days', id: 'LIST' },
                              { type: 'Stats', id: 'LIST' },
                              { type: 'Quests', id: 'LIST' },
                              { type: 'Quest', id: 'LIST' },
                         ];
                    },
               }
          ),
          removeDay: build.mutation<DayType, IDBrand>({
               queryFn: async (body) => {
                    const data = await window.api.removeDay(body);
                    return { data };
               },
               invalidatesTags: [
                    { type: 'Days', id: 'LIST' },
                    { type: 'Stats', id: 'LIST' },
                    { type: 'Quests', id: 'LIST' },
               ],
          }),
     }),
});

export const {
     useGetDaysQuery,
     useAddDayMutation,
     useGetOneDayQuery,
     useAddQuestToDayMutation,
     useUpdateMoodForDayMutation,
     useRemoveQuestFromDayMutation,
     useRemoveDayMutation,
} = dayApi;
