// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';
import HOM_StatChip from './HOM_StatChip';
import { ScrollText, Waypoints } from 'lucide-react';
import type { ColorWheelKey } from '@/collection/constants/COLOR_WHEEL';

/* ===================================================================== */
/*
🧩 HOME QUEST ITEM - Quest Item for the home section.
📶 INPUTS
    - 🔤 Quest - Quest name for the item.
    - 🗂️ Stat - Details for the stat of the item.
    - 🔢 XP - Total exp for the item.
    - 🔢 Quests Value - Total quest for the item.
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     quest: string;
     stat: {
          name: string;
          color: ColorWheelKey;
     };
     XP: number;
     questValue: number;
}

const HOM_QuestItem: React.FC<Props> = ({ className, quest, stat, XP, questValue }) => {
     return (
          <div
               className={twMerge(
                    'flex flex-col gap-1',
                    'bg-background-light border-stroke rounded-lg border p-2',
                    'item-shadow cursor-pointer transition-all hover:border-white',
                    className
               )}
          >
               <div className="flex items-center justify-between">
                    <p className="text-sm font-bold">{quest}</p>
                    <HOM_StatChip color={stat.color} value={stat.name} />
               </div>
               <div className="flex items-center gap-4">
                    <div className="flex gap-1">
                         <Waypoints className="h-4 w-4" />
                         <div className="flex items-center gap-1">
                              <p className="text-xs">{XP}</p>
                              <p className="text-[8px]">Total XP</p>
                         </div>
                    </div>
                    <div className="flex gap-1">
                         <ScrollText className="h-4 w-4" />
                         <div className="flex items-center gap-1">
                              <p className="text-xs">{questValue}</p>
                              <p className="text-[8px]">Total Quests</p>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default HOM_QuestItem;
