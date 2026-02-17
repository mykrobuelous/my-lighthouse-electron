import { useGetDaysQuery } from '@/shared/services/endpoints/dayApi';
import { useGetStatsQuery } from '@/shared/services/endpoints/statApi';
import { getLevelInfo } from '@/shared/utils/levelUtils';
/* ===================================================================== */
/* 🔗 USE LEVEL TOTALS - Get totals of the overall level */

const useLevelTotals = () => {
     const { data: statData } = useGetStatsQuery();
     const { data: dayData } = useGetDaysQuery();

     if (!statData || !dayData) return { loading: true, data: undefined };

     // === ⚙️ INLINE LOGIC ===
     const totals = statData.reduce(
          (acc, statItem) => {
               return {
                    totalQuests: acc.totalQuests + statItem.totalQuests,
                    totalXP: acc.totalXP + statItem.totalXP,
               };
          },
          { totalQuests: 0, totalXP: 0 }
     );

     const dayCount = dayData.length;

     const levelInfo = getLevelInfo(totals.totalXP);

     const averages = {
          XP: Math.floor(totals.totalXP / dayCount),
          Quests: Math.floor(totals.totalQuests / dayCount),
     };

     return { loading: false, data: { totals, dayCount, levelInfo, averages } };
};

export default useLevelTotals;
