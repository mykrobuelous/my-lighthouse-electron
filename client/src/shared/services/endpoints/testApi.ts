import { api } from '../api';

export const testApi = api.injectEndpoints({
     endpoints: (build) => ({
          getTestBackend: build.query<{ backendEnabled: boolean }, void>({
               queryFn: async () => {
                    const data = await window.api.getTestBackend();
                    return { data };
               },
          }),
     }),
});

export const { useGetTestBackendQuery } = testApi;
