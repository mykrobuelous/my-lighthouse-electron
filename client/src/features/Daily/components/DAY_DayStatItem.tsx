// 📦 LIBRARIES IMPORT
import { COLOR_WHEEL, type ColorWheelKey } from '@/collection/constants/COLOR_WHEEL';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 DAY STAT ITEM - It shows the stat item for totals.
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     color: ColorWheelKey;
     stat: string;
     totalQuests: number;
     totalXP: number;
}

const DAY_DayStatItem: React.FC<Props> = ({ className, color, stat, totalQuests, totalXP }) => {
     return (
          <div
               className={twMerge(
                    'flex items-center gap-3 rounded-md border-2 px-2 py-1',
                    COLOR_WHEEL[color].border,
                    className
               )}
          >
               <p className={twMerge('text-2xl', COLOR_WHEEL[color].text)}>{stat}</p>
               <div>
                    <div className="flex items-center gap-1">
                         <p className={twMerge('text-sm', COLOR_WHEEL[color].text)}>{totalXP}</p>
                         <p className={twMerge('text-xs', COLOR_WHEEL[color].text)}>XP</p>
                    </div>
                    <div className="flex items-center gap-1">
                         <p className={twMerge('text-sm', COLOR_WHEEL[color].text)}>
                              {totalQuests}
                         </p>
                         <p className={twMerge('text-xs', COLOR_WHEEL[color].text)}>Quests</p>
                    </div>
               </div>
          </div>
     );
};

export default DAY_DayStatItem;
