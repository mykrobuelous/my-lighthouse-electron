import { useGetOneDayQuery } from '@/shared/services/endpoints/dayApi';
import { navState } from '@/shared/store/reducers/navReducer';
import { useAppSelector } from '@/shared/store/store';
import type { IDBrand } from '@/shared/types/utilTypes';
/* ===================================================================== */
/* 🔗 GET ONE DAY DATA - Get the details of one single day */

const useOneDayData = () => {
     const { selectedDayID } = useAppSelector(navState);

     const { data } = useGetOneDayQuery(selectedDayID ?? ('Not Found' as IDBrand));

     return { dayData: data?.days, questLogsData: data?.questLogs };
};

export default useOneDayData;
