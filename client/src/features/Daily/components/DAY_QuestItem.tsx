// 📦 LIBRARIES IMPORT
import type { ColorWheelKey } from '@/collection/constants/COLOR_WHEEL';
import type { DifficultyType } from '@/collection/data/data.types';
import HOM_StatChip from '@/features/Home/components/HOM_StatChip';
import DifficultyStar from '@/shared/components/DifficultyStar/DifficultyStar';
import { ScrollText } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 QUEST ITEM - Single quest item to select.
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     questName: string;
     difficulty: DifficultyType;
     stat: {
          XP: number;
          color: ColorWheelKey;
          abv: string;
     };
     onClick?: () => void;
}

const DAY_QuestItem: React.FC<Props> = ({ className, questName, difficulty, stat, onClick }) => {
     return (
          <div
               className={twMerge(
                    'flex items-center justify-between',
                    'border-stroke bg-background-light rounded-lg border px-3 py-1',
                    'item-shadow cursor-pointer transition-all hover:border-white',
                    className
               )}
               onClick={onClick}
          >
               <div className="flex items-center gap-3">
                    <ScrollText className="h-6 w-6 shrink-0" />
                    <div className="flex flex-col">
                         <p className="text-sm font-semibold">{questName}</p>
                         <DifficultyStar difficulty={difficulty} />
                    </div>
               </div>
               <div>
                    <HOM_StatChip color={stat.color} value={`+${stat.XP}`} label={stat.abv} />
               </div>
          </div>
     );
};

export default DAY_QuestItem;
