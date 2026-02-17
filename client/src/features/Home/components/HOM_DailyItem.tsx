// 📦 LIBRARIES IMPORT
import { ScrollText, Waypoints } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import HOM_StatChip from './HOM_StatChip';
import type { ColorWheelKey } from '@/collection/constants/COLOR_WHEEL';
import type { IDBrand } from '@/shared/types/utilTypes';

/* ===================================================================== */
/*
🧩 HOME DAILY ITEM - Daily Item for the home page.
📶 INPUTS
    - 🔤 Date - The date of the item.
    - 🔁 Milestone - Milestone name of the item.
    - 🔁 Mood - Mood for the day.
    - 🔢 Quests - Total quest for the day.
    - 🔢 XP - Total XP for that day
    - 🗂️ Stats - Stats for the day.
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     date: string;
     mood: string | null;
     quests: number;
     XP: number;
     stats: {
          id: IDBrand;
          color: ColorWheelKey;
          abv: string;
          XP: number;
     }[];
     onClickHandler: () => void;
}

const HOM_DailyItem: React.FC<Props> = ({
     className,
     date,     
     mood,
     quests,
     XP,
     stats,
     onClickHandler,
}) => {
     return (
          <div
               className={twMerge(
                    'flex flex-col gap-1',
                    'bg-background-light border-stroke rounded-lg border p-2',
                    'item-shadow cursor-pointer transition-all hover:border-white',

                    className
               )}
               onClick={onClickHandler}
          >
               <div className="flex items-center justify-between">
                    <p className="text-sm font-bold">{date}</p>
                    <div className="flex items-center gap-1">
                         <p className="text-xs">Mood:</p>
                         <p className="text-xs font-bold">{mood ? mood : '-'}</p>
                    </div>
               </div>
               <div className="flex items-center justify-between gap-4">
                    <div className="flex gap-1">
                         <ScrollText className="h-4 w-4" />
                         <div className="flex items-center gap-1">
                              <p className="text-xs">{quests}</p>
                              <p className="text-[8px]">Quests</p>
                         </div>
                    </div>
                    <div className="flex gap-1">
                         <Waypoints className="h-4 w-4" />
                         <div className="flex items-center gap-1">
                              <p className="text-xs">{XP}</p>
                              <p className="text-[8px]">XP</p>
                         </div>
                    </div>

                    <div className="flex h-full items-center gap-2">
                         {stats.map((statItem) => (
                              <HOM_StatChip
                                   key={statItem.id}
                                   value={statItem.XP}
                                   label={statItem.abv}
                                   color={statItem.color}
                              />
                         ))}
                    </div>
               </div>
          </div>
     );
};

export default HOM_DailyItem;
