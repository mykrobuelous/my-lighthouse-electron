// 📦 LIBRARIES IMPORT
import type { ColorWheelKey } from '@/collection/constants/COLOR_WHEEL';
import HOM_StatChip from '@/features/Home/components/HOM_StatChip';
import { Swords, Trash2 } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 DAILY QUEST ITEM - Items for adding daily quests.
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     quest: string;
     stat: {
          XP: number;
          color: ColorWheelKey;
          abv: string;
     };
     onDeleteHandler: () => void;
}

const DAY_DailyQuestItem: React.FC<Props> = ({ className, quest, stat, onDeleteHandler }) => {
     return (
          <div
               className={twMerge(
                    'flex items-center justify-between',
                    'bg-background-light border-stroke rounded-lg border px-4 py-1',
                    'item-shadow cursor-pointer transition-all hover:border-white',
                    className
               )}
          >
               <div className="flex items-center gap-2">
                    <Swords className="h-5 w-5" />
                    <p>{quest}</p>
               </div>
               <HOM_StatChip color={stat.color} value={stat.XP} label={stat.abv} />
               <Trash2
                    className="text-text-secondary h-5 w-5 cursor-pointer hover:text-white"
                    onClick={onDeleteHandler}
               />
          </div>
     );
};

export default DAY_DailyQuestItem;
