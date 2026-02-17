// 📦 LIBRARIES IMPORT
import Background from '@/shared/components/Background/Background';
import { ScrollText } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import QST_QuestList from './containers/QST_QuestList';
import BackgroundImage from '@/shared/assets/Background Moon.png';
import { useAppSelector } from '@/shared/store/store';
import { navState } from '@/shared/store/reducers/navReducer';
import QST_QuestView from './containers/QST_QuestView';

/* ===================================================================== */
/*
🧩 QUEST LAYOUT - Layout for the quest page.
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

const QuestLayout: React.FC<Props> = ({ className }) => {
     const { selectedQuestID } = useAppSelector(navState);
     return (
          <Background
               className={twMerge(
                    'flex flex-col gap-4',
                    'page-padding',
                    'overflow-hidden',
                    className
               )}
               background={BackgroundImage}
          >
               <div className="flex items-center gap-2">
                    <ScrollText className="h-8 w-8" strokeWidth={3} />
                    <p className="text-4xl">Level & Progress</p>
               </div>
               {selectedQuestID ? <QST_QuestView /> : <QST_QuestList />}
          </Background>
     );
};

export default QuestLayout;
