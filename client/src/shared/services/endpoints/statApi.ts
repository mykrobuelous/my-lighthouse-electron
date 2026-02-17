import { type StatsTotalType } from '@/collection/data/data.types';
import { api } from '../api';

export const statApi = api.injectEndpoints({
     endpoints: (build) => ({
          getStats: build.query<StatsTotalType[], void>({
               queryFn: async () => {
                    const data = await window.api.getStats();
                    return { data };
               },
               providesTags: [{ type: 'Stats', id: 'LIST' }],
          }),
     }),
});

export const { useGetStatsQuery } = statApi;
