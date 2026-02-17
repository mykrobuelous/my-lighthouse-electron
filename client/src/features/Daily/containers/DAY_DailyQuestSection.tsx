// 📦 LIBRARIES IMPORT
import Card from '@/shared/components/Background/Card';
import CardTitle from '@/shared/components/Title/CardTitle';
import { CalendarDays } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import DAY_DailyQuestItem from '../components/DAY_DailyQuestItem';
import type { CompleteQuestLogsType } from '@/collection/data/data.types';
import { useRemoveQuestFromDayMutation } from '@/shared/services/endpoints/dayApi';
import type { IDBrand } from '@/shared/types/utilTypes';

/* ===================================================================== */
/*
🧩 DAILY QUEST SECTION - Where the list of accomplished daily quest are added.
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     quests: CompleteQuestLogsType[];
     dayID: IDBrand;
}

const DAY_DailyQuestSection: React.FC<Props> = ({ className, quests, dayID }) => {
     const [removeQuestLog] = useRemoveQuestFromDayMutation();

     const onRemoveHandler = (questLogID: IDBrand) => {
          removeQuestLog({ dayID, questLogID });
     };

     return (
          <Card
               className={twMerge('flex flex-col gap-2 overflow-hidden', 'p-3', className)}
               containerTWName="flex-1 overflow-hidden"
          >
               <CardTitle title="Daily Quest" Icon={CalendarDays} />
               <div className="flex flex-1 flex-col gap-2 overflow-y-scroll">
                    {[...quests].reverse().map((questItem) => (
                         <DAY_DailyQuestItem
                              key={questItem.questlogs.id}
                              quest={questItem.quests.name}
                              stat={{
                                   abv: questItem.stats.abv,
                                   color: questItem.stats.color,
                                   XP: questItem.quests.XPReward,
                              }}
                              onDeleteHandler={() => onRemoveHandler(questItem.questlogs.id)}
                         />
                    ))}
               </div>
          </Card>
     );
};

export default DAY_DailyQuestSection;
