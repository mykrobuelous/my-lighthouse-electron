// 📦 LIBRARIES IMPORT
import { COLOR_WHEEL, type ColorWheelKey } from '@/collection/constants/COLOR_WHEEL';
import LoadingBar from '@/shared/components/LoadingBar/LoadingBar';
import { getLevelInfo } from '@/shared/utils/levelUtils';
import { MessageCircle, ScrollText, Waypoints } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 LEVEL STATS VIEW - Level stat view for all the stats.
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
     statName: string;
     description: string;
     motivationQuote: string;
     totalQuest: number;
     totalXP: number;
}

const LEV_StatSection: React.FC<Props> = ({
     className,
     color,
     statName,
     motivationQuote,
     description,
     totalQuest,
     totalXP,
}) => {
     // === ⚙️ INLINE LOGIC ===
     const levelInfo = getLevelInfo(totalXP);
     return (
          <div
               className={twMerge(
                    'border-stroke item-shadow rounded-t-lg border',
                    'overflow-hidden',
                    className
               )}
          >
               <div
                    className={twMerge(
                         'flex items-center justify-between',
                         'px-3 py-1 *:text-black',
                         COLOR_WHEEL[color].background
                    )}
               >
                    <div className="flex items-center gap-2">
                         <div>
                              <p className="text-lg leading-none font-bold">{statName}</p>
                              <p className="text-xs">{description}</p>
                         </div>
                    </div>
                    <div className="flex-center h-12 w-12 flex-col rounded-full border-3">
                         <p className="text-xl leading-none font-bold">{levelInfo.level}</p>
                         <p className="text-[8px] leading-none">level</p>
                    </div>
               </div>
               <div className="bg-background-dark flex justify-between px-3 py-0.5">
                    <div className="flex items-center gap-2">
                         <div className="flex items-center gap-2">
                              <ScrollText className="h-5 w-5" />
                              <div className="flex items-center gap-1">
                                   <p className="text-sm">{totalQuest}</p>
                                   <p className="text-xs">Total Quest</p>
                              </div>
                         </div>
                         <div className="flex items-center gap-2">
                              <Waypoints className="h-5 w-5" />
                              <div className="flex items-center gap-1">
                                   <p className="text-sm">{totalXP}</p>
                                   <p className="text-xs">Total XP</p>
                              </div>
                         </div>
                    </div>
                    <div className="flex items-center gap-2">
                         <LoadingBar progress={levelInfo.XPCurrent / levelInfo.XPNeeded} />
                         <div>
                              <p className="text-sm">
                                   {levelInfo.XPCurrent} / {levelInfo.XPNeeded}
                              </p>
                         </div>
                    </div>
               </div>
               <div className="bg-background-light border-stroke flex items-center gap-2 border-t-2 px-3 py-1">
                    <MessageCircle className="h-4 w-4" strokeWidth={4} />
                    <p className="text-[10px]">{motivationQuote}</p>
               </div>
          </div>
     );
};

export default LEV_StatSection;
