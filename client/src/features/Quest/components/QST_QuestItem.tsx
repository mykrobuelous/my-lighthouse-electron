// 📦 LIBRARIES IMPORT
import type { ColorWheelKey } from '@/collection/constants/COLOR_WHEEL';
import type { DifficultyType } from '@/collection/data/data.types';
import HOM_StatChip from '@/features/Home/components/HOM_StatChip';
import DifficultyStar from '@/shared/components/DifficultyStar/DifficultyStar';
import { ScrollText } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 QUEST ITEM - Quest item for the quest list.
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
     difficulty: DifficultyType;
     stat: {
          abv: string;
          color: ColorWheelKey;
          xpReward: number;
     };
     active: boolean;
     onClickHandler: () => void;
}

const QST_QuestItem: React.FC<Props> = ({
     className,
     quest,
     difficulty,
     stat,
     onClickHandler,
     active,
}) => {
     return (
          <div
               className={twMerge(
                    'flex items-center justify-between',
                    'bg-background-light border-stroke rounded-lg border px-3 py-1',
                    'item-shadow cursor-pointer transition-all hover:border-white',
                    active ? 'opacity-100' : 'opacity-60',
                    className
               )}
               onClick={onClickHandler}
          >
               <div className="flex w-100 gap-2 overflow-hidden">
                    <ScrollText className="h-6 w-6 shrink-0" />
                    <p className="truncate">{quest}</p>
               </div>
               <DifficultyStar difficulty={difficulty} />
               <div className="flex-center w-30 justify-end">
                    <HOM_StatChip color={stat.color} value={stat.xpReward} label={stat.abv} />
               </div>
          </div>
     );
};

export default QST_QuestItem;
