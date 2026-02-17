import {
     type TotalQuestType,
     type QuestType,
     type QuestStatsJoinType,
     type InputQuestType,
} from '@/collection/data/data.types';
import { api } from '../api';
import type { IDBrand } from '@/shared/types/utilTypes';

export const questApi = api.injectEndpoints({
     endpoints: (build) => ({
          getQuests: build.query<QuestStatsJoinType[], void>({
               queryFn: async () => {
                    const data = await window.api.getQuests();
                    return { data };
               },
               providesTags: [{ type: 'Quests', id: 'LIST' }],
          }),
          getOneQuest: build.query<TotalQuestType, IDBrand>({
               queryFn: async (id) => {
                    const data = await window.api.getOneQuest(id);
                    return { data };
               },
               providesTags: (_result, _error, ID) => {
                    return [{ type: 'Quest', id: ID }];
               },
          }),
          getTotalQuests: build.query<TotalQuestType[], void>({
               queryFn: async () => {
                    const data = await window.api.getTotalQuests();
                    return { data };
               },
               providesTags: [{ type: 'Quests', id: 'LIST' }],
          }),
          addQuest: build.mutation<QuestType, InputQuestType>({
               queryFn: async (body) => {
                    const data = await window.api.addQuest(body);
                    return { data };
               },
               invalidatesTags: [{ type: 'Quests', id: 'LIST' }],
          }),
          toggleActiveQuest: build.mutation<QuestType, { id: IDBrand; active: boolean }>({
               queryFn: async (body) => {
                    const data = await window.api.toggleActiveQuest(body.id, body.active);
                    return { data };
               },
               invalidatesTags: (_result, _error, { id }) => {
                    return [
                         { type: 'Quest', id },
                         { type: 'Quests', id: 'LIST' },
                    ];
               },
          }),
          updateQuest: build.mutation<QuestType, { id: IDBrand } & InputQuestType>({
               queryFn: async (body) => {
                    const { id, ...newBody } = body;
                    const data = await window.api.updateQuest(id, newBody);
                    return { data };
               },
               invalidatesTags: (_result, _error, { id }) => {
                    return [
                         { type: 'Quest', id },
                         { type: 'Quests', id: 'LIST' },
                    ];
               },
          }),
     }),
});

export const {
     useAddQuestMutation,
     useGetQuestsQuery,
     useGetTotalQuestsQuery,
     useGetOneQuestQuery,
     useToggleActiveQuestMutation,
     useUpdateQuestMutation,
} = questApi;
