// 📦 LIBRARIES IMPORT
import Background from '@/shared/components/Background/Background';
import { ChartNoAxesColumn } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import LEV_StatSection from './components/LEV_StatSection';
import LEV_TotalSection from './components/LEV_TotalSection';
import BackgroundImage from '@/shared/assets/Background City.png';
import { useGetStatsQuery } from '@/shared/services/endpoints/statApi';
import Loading from '@/shared/components/Loading/Loading';

/* ===================================================================== */
/*
🧩 LEVEL LAYOUT - The level & progress layout of the applicatin.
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

const LevelLayout: React.FC<Props> = ({ className }) => {
     const { data: statData } = useGetStatsQuery();
     if (!statData) return <Loading />;
     return (
          <Background
               background={BackgroundImage}
               className={twMerge('flex flex-col gap-5', 'page-padding', className)}
          >
               <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                         <ChartNoAxesColumn className="h-8 w-8" strokeWidth={3} />
                         <p className="text-4xl">Level & Progress</p>
                    </div>
                    <p>You are doing well. Let's take it easy. Just one tiny thing a day.</p>
               </div>
               <div className="flex w-230 flex-1 gap-4">
                    <div className="flex flex-1 flex-col justify-between">
                         {statData.map((statItem) => (
                              <LEV_StatSection
                                   key={statItem.id}
                                   color={statItem.color}
                                   statName={statItem.name}
                                   description={statItem.description}
                                   motivationQuote={statItem.motivationQuote}
                                   totalQuest={statItem.totalQuests}
                                   totalXP={statItem.totalXP}
                              />
                         ))}
                    </div>
                    <div className="w-100">
                         <LEV_TotalSection />
                    </div>
               </div>
          </Background>
     );
};

export default LevelLayout;
