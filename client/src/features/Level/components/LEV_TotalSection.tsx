// 📦 LIBRARIES IMPORT
import { ChartNoAxesCombined, ScrollText, Waypoints } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import BackgroundMoonImage from '@/shared/assets/Background Moon.png';
import LoadingBar from '@/shared/components/LoadingBar/LoadingBar';
import useLevelTotals from '../hooks/useLevelTotals';
import Loading from '@/shared/components/Loading/Loading';

/* ===================================================================== */
/*
🧩 TOTALS SECTION - Section for the totals of the section.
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

const LEV_TotalSection: React.FC<Props> = ({ className }) => {
     // === 🧠 DATA HOOKS ===
     const { data: totalData, loading } = useLevelTotals();

     if (loading) return <Loading />;

     return (
          <div
               className={twMerge(
                    'flex h-full flex-col',
                    'border-stroke item-shadow rounded-t-lg border',
                    'overflow-hidden',
                    className
               )}
          >
               <div
                    className={twMerge(
                         'flex items-center justify-between',
                         'bg-gen-blue px-3 py-1 *:text-black'
                    )}
               >
                    <div className="flex items-center gap-2">
                         <ChartNoAxesCombined className="h-9 w-9" />
                         <div>
                              <p className="text-lg leading-none font-bold">Total</p>
                              <p className="text-xs">Overall total stats</p>
                         </div>
                    </div>
                    <div className="flex-center h-12 w-12 flex-col rounded-full border-3">
                         <p className="text-xl leading-none font-bold">
                              {totalData?.levelInfo.level}
                         </p>
                         <p className="text-[8px] leading-none">level</p>
                    </div>
               </div>
               <div className="bg-background-dark flex flex-col justify-between gap-1 px-3 py-1">
                    <div className="flex items-center gap-4">
                         <div className="flex items-center gap-2">
                              <ScrollText className="h-5 w-5" />
                              <div className="flex items-center gap-1">
                                   <p className="text-sm">{totalData?.totals.totalQuests}</p>
                                   <p className="text-xs">Total Quest</p>
                              </div>
                         </div>
                         <div className="flex items-center gap-2">
                              <Waypoints className="h-5 w-5" />
                              <div className="flex items-center gap-2">
                                   <div className="flex items-center gap-1">
                                        <p className="text-sm">{totalData?.totals.totalXP}</p>
                                        <p className="text-xs">XP</p>
                                   </div>
                              </div>
                         </div>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                         <LoadingBar
                              progress={
                                   totalData
                                        ? totalData.levelInfo.XPCurrent /
                                          totalData.levelInfo.XPNeeded
                                        : 0
                              }
                              className="flex-1"
                         />
                         <p className="text-sm">
                              {totalData?.levelInfo.XPCurrent} / {totalData?.levelInfo.XPNeeded}
                         </p>
                    </div>
               </div>
               <div
                    className={twMerge(
                         'flex flex-col items-center gap-3',
                         'bg-background-light border-stroke border-t-2 px-3 py-4'
                    )}
               >
                    <div className="flex-center gap-6">
                         <div className="flex-center h-20 w-20 flex-col rounded-full border-4">
                              <p className="text-2xl leading-none font-bold">
                                   {totalData?.totals.totalXP}
                              </p>
                              <p className="text-xs leading-none">XP</p>
                         </div>
                         <div className="flex-center h-20 w-20 flex-col rounded-full border-4">
                              <p className="text-2xl leading-none font-bold">
                                   {totalData?.totals.totalQuests}
                              </p>
                              <p className="text-xs leading-none">Quests</p>
                         </div>
                         <div className="flex-center h-20 w-20 flex-col rounded-full border-4">
                              <p className="text-2xl leading-none font-bold">
                                   {totalData?.dayCount}
                              </p>
                              <p className="text-xs leading-none">Days</p>
                         </div>
                    </div>
                    <div className="flex justify-baseline gap-4">
                         <div className="flex items-center gap-2">
                              <Waypoints className="h-5 w-5" />
                              <div className="flex items-center gap-1">
                                   <p>{totalData?.averages.XP || 0}</p>
                                   <p className="text-sm">Average XP</p>
                              </div>
                         </div>
                         <div className="flex items-center gap-2">
                              <ScrollText className="h-5 w-5" />
                              <div className="flex items-center gap-2">
                                   <p>{totalData?.averages.Quests || 0}</p>
                                   <p className="text-sm">Average Quests</p>
                              </div>
                         </div>
                    </div>
               </div>
               <div className="relative flex-1 overflow-hidden">
                    <img
                         src={BackgroundMoonImage}
                         alt="Background Moon"
                         className="absolute inset-0 z-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 z-10 bg-black/60" />
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4">
                         <p className="text-md w-80 text-center text-white italic">
                              "One small thing today will make tomorrow a little bit better"
                         </p>
                         <p className="text-xs font-semibold text-white">Mark Twain</p>
                    </div>
               </div>
          </div>
     );
};

export default LEV_TotalSection;
