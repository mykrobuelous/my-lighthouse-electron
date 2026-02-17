// 📦 LIBRARIES IMPORT
import type { StatType } from '@/collection/data/data.types';
import HOM_StatChip from '@/features/Home/components/HOM_StatChip';
import { ScrollText, Waypoints } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 DAY ITEM - Daily day item for the list.
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     date: string;
     stats: (StatType & { totalQuests: number; totalXP: number })[];
     onClickHandler: () => void;
}

const DAY_DayItem: React.FC<Props> = ({ className, date, stats, onClickHandler }) => {
     const totals = stats.reduce(
          (acc, statItem) => {
               acc.xp += statItem.totalXP;
               acc.quests += statItem.totalQuests;
               return acc;
          },
          { xp: 0, quests: 0 }
     );

     return (
          <div
               className={twMerge(
                    'flex items-center justify-between',
                    'bg-background-light border-stroke rounded-lg border px-4 py-2',
                    'item-shadow cursor-pointer transition-all hover:border-white',
                    className
               )}
               onClick={onClickHandler}
          >
               <p className="font-semibold">{date}</p>
               <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                         <Waypoints className="h-4 w-4" />
                         <div className="flex items-center gap-1">
                              <p className="text-sm">{totals.xp}</p>
                              <p className="text-xs">XP</p>
                         </div>
                    </div>
                    <div className="flex items-center gap-1">
                         <ScrollText className="h-4 w-4" />
                         <div className="flex items-center gap-1">
                              <p className="text-sm">{totals.quests}</p>
                              <p className="text-xs">Quests</p>
                         </div>
                    </div>
               </div>
               <div className="flex items-center gap-2">
                    {stats.map((statItem) => (
                         <HOM_StatChip
                              key={statItem.id}
                              color={statItem.color}
                              value={statItem.totalXP}
                              label={statItem.abv}
                         />
                    ))}
               </div>
          </div>
     );
};

export default DAY_DayItem;
