// 📦 LIBRARIES IMPORT
import Card from '@/shared/components/Background/Card';
import CardTitle from '@/shared/components/Title/CardTitle';
import { ScrollText, Search } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import DAY_QuestItem from '../components/DAY_QuestItem';
import Input from '@/shared/components/Input/Input';
import { useGetQuestsQuery } from '@/shared/services/endpoints/questApi';
import Loading from '@/shared/components/Loading/Loading';
import { useAddQuestToDayMutation } from '@/shared/services/endpoints/dayApi';
import type { IDBrand } from '@/shared/types/utilTypes';
import { useState } from 'react';
import toast from 'react-hot-toast';

/* ===================================================================== */
/*
🧩 DAY QUEST SECTION - Day quest section
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     dayID: IDBrand;
}

const DAY_QuestsSection: React.FC<Props> = ({ className, dayID }) => {
     const [searchTerm, setSearchTerm] = useState('');
     const { data: questData } = useGetQuestsQuery();
     const [addQuestToDay] = useAddQuestToDayMutation();

     if (!questData) return <Loading />;

     const activeQuestData = questData.filter((questItem) => questItem.quests.active);

     const filteredQuestData = activeQuestData.filter((questItem) =>
          questItem.quests.name.toLowerCase().includes(searchTerm.toLowerCase())
     );

     const onClickHandler = async (questID: IDBrand, quest: string) => {
          try {
               await addQuestToDay({ id: dayID, questID });
               toast.success(`${quest} added to the day!`);
          } catch (error) {
               console.error('Failed to add Quest to Day', error);
          }
     };

     return (
          <Card
               className={twMerge('flex flex-col gap-2', 'p-3', 'overflow-hidden', className)}
               containerTWName="flex-1 overflow-hidden"
          >
               <CardTitle title="Quests" Icon={ScrollText} />
               <Input
                    containerTWName="w-full"
                    Icon={Search}
                    placeholder="Search for quest"
                    onChange={(e) => setSearchTerm(e.target.value)}
                    value={searchTerm}
               />
               <div className="flex flex-1 flex-col gap-2 overflow-y-scroll">
                    {filteredQuestData.map((questItem) => (
                         <DAY_QuestItem
                              key={questItem.quests.id}
                              questName={questItem.quests.name}
                              difficulty={questItem.quests.difficulty}
                              stat={{
                                   abv: questItem.stats.abv,
                                   color: questItem.stats.color,
                                   XP: questItem.quests.XPReward,
                              }}
                              onClick={() =>
                                   onClickHandler(questItem.quests.id, questItem.quests.name)
                              }
                         />
                    ))}
               </div>
          </Card>
     );
};

export default DAY_QuestsSection;
