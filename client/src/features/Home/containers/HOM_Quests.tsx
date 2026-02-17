// 📦 LIBRARIES IMPORT
import Card from '@/shared/components/Background/Card';
import CardTitle from '@/shared/components/Title/CardTitle';
import { Trophy } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import HOM_QuestItem from '../components/HOM_QuestItem';
import { useGetTotalQuestsQuery } from '@/shared/services/endpoints/questApi';
import Loading from '@/shared/components/Loading/Loading';

/* ===================================================================== */
/*
🧩 HOME QUESTS - Top quest in the home page.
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

const HOM_Quests: React.FC<Props> = ({ className }) => {
     const { data: questData } = useGetTotalQuestsQuery();

     if (!questData) return <Loading />;

     return (
          <Card
               className={twMerge('flex flex-col gap-2', 'p-3', className)}
               containerTWName="flex-1"
          >
               <CardTitle title="Top Quest" Icon={Trophy} />
               <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
                    {questData.map((questItem) => (
                         <HOM_QuestItem
                              key={questItem.quests.id}
                              quest={questItem.quests.name}
                              XP={questItem.quests.XPReward * questItem.totalQuests}
                              questValue={questItem.totalQuests}
                              stat={{
                                   name: questItem.stats.name,
                                   color: questItem.stats.color,
                              }}
                         />
                    ))}
               </div>
          </Card>
     );
};

export default HOM_Quests;
