// 📦 LIBRARIES IMPORT
import Card from '@/shared/components/Background/Card';
import CardTitle from '@/shared/components/Title/CardTitle';
import { ChartNoAxesCombined, ScrollText, Waypoints } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import DAY_DayStatItem from '../components/DAY_DayStatItem';
import type { StatsTotalType } from '@/collection/data/data.types';

/* ===================================================================== */
/*
🧩 TOTAL SECTION - View the totals of the day.
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     totalQuests: number;
     stats: StatsTotalType[];
}

const DAY_TotalSection: React.FC<Props> = ({ className, totalQuests, stats }) => {
     const totalXP = stats.reduce((acc, statItem) => {
          return acc + statItem.totalXP;
     }, 0);

     return (
          <Card className={twMerge('flex flex-col gap-2 p-3', className)} containerTWName="w-fit">
               <div className="flex items-center gap-4">
                    <CardTitle Icon={ChartNoAxesCombined} title="Daily Totals" />

                    <div className="flex items-center gap-4">
                         <div className="flex items-center gap-2">
                              <Waypoints className="h-4 w-4" />
                              <div className="flex items-center gap-1">
                                   <p className="text-sm">{totalXP}</p>
                                   <p className="text-xs">XP</p>
                              </div>
                         </div>
                         <div className="flex items-center gap-2">
                              <ScrollText className="h-4 w-4" />
                              <div className="flex items-center gap-1">
                                   <p className="text-sm">{totalQuests}</p>
                                   <p className="text-xs">Quests</p>
                              </div>
                         </div>
                    </div>
               </div>
               <div className="flex items-center gap-4">
                    {stats.map((statItem) => (
                         <DAY_DayStatItem
                              key={statItem.id}
                              color={statItem.color}
                              stat={statItem.abv}
                              totalQuests={statItem.totalQuests}
                              totalXP={statItem.totalXP}
                         />
                    ))}
               </div>
          </Card>
     );
};

export default DAY_TotalSection;
