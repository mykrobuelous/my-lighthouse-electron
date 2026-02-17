// 📦 LIBRARIES IMPORT
import Card from '@/shared/components/Background/Card';
import { twMerge } from 'tailwind-merge';
import { Calendar1 } from 'lucide-react';
import CardTitle from '@/shared/components/Title/CardTitle';
import { useGetDaysQuery } from '@/shared/services/endpoints/dayApi';
import Loading from '@/shared/components/Loading/Loading';
import HOM_DailyItem from '../components/HOM_DailyItem';
import { formatDate } from '@/shared/utils/dateUtils';
import useNav from '@/features/Navbar/hooks/useNav';
import type { IDBrand } from '@/shared/types/utilTypes';

/* ===================================================================== */
/*
🧩 HOME MOMENTUM - Display the number of days for the momentum.
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
}

const HOM_Momentum: React.FC<Props> = ({ className }) => {
     const { data: dayData } = useGetDaysQuery();
     const { setMainPageNav, setSelectedDay } = useNav();

     if (!dayData) return <Loading />;

     const onClickHandler = (dayID: IDBrand) => {
          setSelectedDay(dayID);
          setMainPageNav('DAILY_PAGE');
     };

     return (
          <Card
               className={twMerge('flex h-full flex-col gap-2 overflow-hidden p-3', className)}
               containerTWName="w-110 overflow-hidden"
          >
               <CardTitle Icon={Calendar1} title="Momentum" />
               <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
                    {dayData.map((dayItem) => {
                         return (
                              <HOM_DailyItem
                                   key={dayItem.id}
                                   date={formatDate(dayItem.date)}
                                   mood={dayItem.mood}
                                   stats={dayItem.stats.map((statItem) => ({
                                        abv: statItem.abv,
                                        color: statItem.color,
                                        id: statItem.id,
                                        XP: statItem.totalXP,
                                   }))}
                                   quests={dayItem.stats.reduce(
                                        (acc, statItem) => acc + statItem.totalQuests,
                                        0
                                   )}
                                   XP={dayItem.stats.reduce(
                                        (acc, statItem) => acc + statItem.totalXP,
                                        0
                                   )}
                                   onClickHandler={() => onClickHandler(dayItem.id)}
                              />
                         );
                    })}
               </div>
          </Card>
     );
};

export default HOM_Momentum;
