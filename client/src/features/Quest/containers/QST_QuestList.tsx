// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';
import QST_QuestItem from '../components/QST_QuestItem';
import { useGetQuestsQuery } from '@/shared/services/endpoints/questApi';
import Loading from '@/shared/components/Loading/Loading';
import Input from '@/shared/components/Input/Input';
import { ScrollText, Search } from 'lucide-react';
import Button from '@/shared/components/Button/Button';
import { useModal } from '@/shared/context/ModalContext/useModal';
import QST_AddQuestModal from '../modals/QST_AddQuestModal';
import useNav from '@/features/Navbar/hooks/useNav';
import { useState } from 'react';
import CheckBox from '@/shared/components/Input/CheckBox';

/* ===================================================================== */
/*
🧩 QUEST LIST - It gives the list of the quests that can be added to daily.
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

const QST_QuestList: React.FC<Props> = ({ className }) => {
     const [searchTerm, setSearchTerm] = useState('');
     const [active, setActive] = useState(true);
     const { data: questData } = useGetQuestsQuery();
     const { openModal, closeModal } = useModal();
     const { setSelectedQuest } = useNav();

     if (!questData) return <Loading />;

     // === ⚙️ INLINE LOGIC ===
     const activeQuestData = active
          ? questData.filter((questItem) => questItem.quests.active)
          : questData;

     const filteredQuestData = activeQuestData.filter((questItem) =>
          questItem.quests.name.toLowerCase().includes(searchTerm.toLowerCase())
     );

     return (
          <div className="flex flex-1 flex-col gap-4 overflow-hidden">
               <div className="flex items-center gap-2">
                    <Input
                         Icon={Search}
                         placeholder="Search"
                         value={searchTerm}
                         onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <CheckBox
                         label="Active Quests"
                         onClickHandler={() => setActive((prev) => !prev)}
                         enabled={active}
                    />
               </div>
               <div
                    className={twMerge(
                         'flex w-180 flex-1 flex-col gap-2 overflow-y-scroll',
                         className
                    )}
               >
                    {filteredQuestData.map((questItem) => (
                         <QST_QuestItem
                              key={questItem.quests.id}
                              quest={questItem.quests.name}
                              difficulty={questItem.quests.difficulty}
                              stat={{
                                   abv: questItem.stats.abv,
                                   color: questItem.stats.color,
                                   xpReward: questItem.quests.XPReward,
                              }}
                              active={questItem.quests.active}
                              onClickHandler={() => setSelectedQuest(questItem.quests.id)}
                         />
                    ))}
               </div>
               <Button
                    Icon={ScrollText}
                    className="w-fit"
                    onClick={() => openModal(<QST_AddQuestModal onCloseHandler={closeModal} />)}
               >
                    Add New Quest
               </Button>
          </div>
     );
};

export default QST_QuestList;
