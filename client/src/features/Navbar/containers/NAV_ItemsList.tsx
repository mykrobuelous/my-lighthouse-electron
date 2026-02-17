// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';
import NAV_Item from '../components/NAV_Item';
import { Calendar1, ChartNoAxesColumn, Home, ScrollText } from 'lucide-react';
import { useAppSelector } from '@/shared/store/store';
import { navState } from '@/shared/store/reducers/navReducer';
import useNav from '../hooks/useNav';

/* ===================================================================== */
/*
🧩 NAV ITEM LIST - Contains the nav items.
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

const NAV_ItemsList: React.FC<Props> = ({ className }) => {
     // === 🧠 DATA HOOKS ===
     const { mainPageNav } = useAppSelector(navState);

     // === 🔄 FUNCTION HOOKS ===
     const { setMainPageNav } = useNav();

     return (
          <div className={twMerge('flex flex-1 flex-col gap-2', 'px-2 py-4', className)}>
               <NAV_Item
                    Icon={Home}
                    item="Home"
                    isSelected={mainPageNav === 'HOME_PAGE'}
                    onClickHandler={() => {
                         if (mainPageNav !== 'HOME_PAGE') setMainPageNav('HOME_PAGE');
                    }}
               />
               <NAV_Item
                    Icon={ChartNoAxesColumn}
                    item="Level & Progress"
                    isSelected={mainPageNav === 'LEVEL_PAGE'}
                    onClickHandler={() => {
                         if (mainPageNav !== 'LEVEL_PAGE') setMainPageNav('LEVEL_PAGE');
                    }}
               />
               <NAV_Item
                    Icon={Calendar1}
                    item="Daily Progress"
                    isSelected={mainPageNav === 'DAILY_PAGE'}
                    onClickHandler={() => {
                         if (mainPageNav !== 'DAILY_PAGE') setMainPageNav('DAILY_PAGE');
                    }}
               />
               <NAV_Item
                    Icon={ScrollText}
                    item="Quests"
                    isSelected={mainPageNav === 'QUEST_PAGE'}
                    onClickHandler={() => {
                         if (mainPageNav !== 'QUEST_PAGE') setMainPageNav('QUEST_PAGE');
                    }}
               />
          </div>
     );
};

export default NAV_ItemsList;
