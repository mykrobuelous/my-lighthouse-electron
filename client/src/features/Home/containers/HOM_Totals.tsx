// 📦 LIBRARIES IMPORT
import Card from '@/shared/components/Background/Card';
import { twMerge } from 'tailwind-merge';
import { ChartNoAxesColumnIncreasing, ScrollText, Waypoints } from 'lucide-react';
import CardTitle from '@/shared/components/Title/CardTitle';
import useLevelTotals from '@/features/Level/hooks/useLevelTotals';
import Loading from '@/shared/components/Loading/Loading';

/* ===================================================================== */
/*
🧩 HOME TOTALS - Totals for the home page.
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

const HOM_Totals: React.FC<Props> = ({ className }) => {
     // === 🧠 DATA HOOKS ===
     const { data: totalData, loading } = useLevelTotals();

     if (loading) return <Loading />;

     return (
          <Card
               className={twMerge('flex flex-col gap-2', 'p-3', className)}
               containerTWName="flex-1"
               backgroundTWName="opacity-80"
          >
               <CardTitle Icon={ChartNoAxesColumnIncreasing} title="Totals" />
               <div className="flex-center flex-1 gap-6">
                    <div className="flex-center h-20 w-20 flex-col rounded-full border-4 font-bold">
                         <p className="text-2xl leading-none">{totalData?.totals.totalXP}</p>
                         <p className="text-xs leading-none">XP</p>
                    </div>
                    <div className="flex-center h-20 w-20 flex-col rounded-full border-4 font-bold">
                         <p className="text-2xl leading-none">{totalData?.totals.totalQuests}</p>
                         <p className="text-xs leading-none">Quests</p>
                    </div>
                    <div className="flex-center h-20 w-20 flex-col rounded-full border-4 font-bold">
                         <p className="text-2xl leading-none">{totalData?.dayCount}</p>
                         <p className="text-xs leading-none">Days</p>
                    </div>
               </div>
               <div className="flex-center h-10 justify-between">
                    <div className="flex gap-2">
                         <Waypoints className="h-5 w-5" />
                         <p className="text-sm">{totalData?.averages.XP || 0} Average XP</p>
                    </div>
                    <div className="flex gap-2">
                         <ScrollText className="h-5 w-5" />
                         <p className="text-sm">{totalData?.averages.Quests || 0} Average Quests</p>
                    </div>
               </div>
          </Card>
     );
};

export default HOM_Totals;
