// 📦 LIBRARIES IMPORT
import { COLOR_WHEEL } from '@/collection/constants/COLOR_WHEEL';
import useNav from '@/features/Navbar/hooks/useNav';
import Card from '@/shared/components/Background/Card';
import Button from '@/shared/components/Button/Button';
import DifficultyStar from '@/shared/components/DifficultyStar/DifficultyStar';
import Loading from '@/shared/components/Loading/Loading';
import { useModal } from '@/shared/context/ModalContext/useModal';
import {
     useGetOneQuestQuery,
     useToggleActiveQuestMutation,
} from '@/shared/services/endpoints/questApi';
import { navState } from '@/shared/store/reducers/navReducer';
import { useAppSelector } from '@/shared/store/store';
import type { IDBrand } from '@/shared/types/utilTypes';
import { ChevronLeft, Waypoints } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import QST_AddQuestModal from '../modals/QST_AddQuestModal';

/* ===================================================================== */
/*
🧩 QUEST VIEW - It shows the records of a single quest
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

const QST_QuestView: React.FC<Props> = ({ className }) => {
     const { selectedQuestID } = useAppSelector(navState);
     const { data: questData } = useGetOneQuestQuery(selectedQuestID ?? ('NULL' as IDBrand));
     const [toggleQuest] = useToggleActiveQuestMutation();
     const { setSelectedQuest } = useNav();
     const { openModal, closeModal } = useModal();

     if (!questData) return <Loading />;

     return (
          <Card
               className={twMerge('flex flex-col gap-4 px-4 py-4', className)}
               containerTWName="w-fit h-fit"
          >
               <div
                    className="flex cursor-pointer items-center gap-1"
                    onClick={() => setSelectedQuest(null)}
               >
                    <ChevronLeft />
                    <p>Back to Quests</p>
               </div>
               <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-10">
                         <p className="text-2xl">{questData.quests.name}</p>
                         <DifficultyStar difficulty={questData.quests.difficulty} />
                    </div>
                    <div className="flex items-center gap-4">
                         <div
                              className={twMerge(
                                   'flex-center w-fit rounded-sm px-3',
                                   COLOR_WHEEL[questData.stats.color].background
                              )}
                         >
                              <p className="text-lg">{questData.stats.name}</p>
                         </div>
                         <div className="flex items-center gap-2">
                              <Waypoints />
                              <div className="flex items-center gap-1">
                                   <p>{questData.totalQuests * questData.quests.XPReward}</p>
                                   <p className="text-sm">XP</p>
                              </div>
                         </div>
                         <div className="flex items-center gap-2">
                              <Waypoints />
                              <div className="flex items-center gap-1">
                                   <p>{questData.totalQuests}</p>
                                   <p className="text-sm">Quests</p>
                              </div>
                         </div>
                    </div>
               </div>
               <div className="flex justify-end gap-2">
                    <Button
                         className="bg-gen-yellow"
                         onClick={() =>
                              openModal(
                                   <QST_AddQuestModal
                                        quests={{
                                             questID: questData.quests.id,
                                             questName: questData.quests.name,
                                             xpReward: questData.quests.XPReward,
                                             statId: questData.stats.id,
                                             difficulty: questData.quests.difficulty,
                                        }}
                                        onCloseHandler={closeModal}
                                   />
                              )
                         }
                    >
                         Edit Quests
                    </Button>
                    {questData.quests.active ? (
                         <Button
                              onClick={() =>
                                   toggleQuest({ active: false, id: questData.quests.id })
                              }
                         >
                              Active
                         </Button>
                    ) : (
                         <Button
                              onClick={() => toggleQuest({ active: true, id: questData.quests.id })}
                              className="bg-gen-red"
                         >
                              Inactive
                         </Button>
                    )}
               </div>
          </Card>
     );
};

export default QST_QuestView;
