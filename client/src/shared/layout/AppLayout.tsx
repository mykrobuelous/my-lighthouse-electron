// 📦 LIBRARIES IMPORT
import NavbarLayout from '@/features/Navbar/NavbarLayout';
import { twMerge } from 'tailwind-merge';
import { useAppSelector } from '../store/store';
import { navState } from '../store/reducers/navReducer';
import HomeLayout from '@/features/Home/HomeLayout';
import LevelLayout from '@/features/Level/LevelLayout';
import DailyLayout from '@/features/Daily/DailyLayout';
import QuestLayout from '@/features/Quest/QuestLayout';
/* ===================================================================== */
/*
🧩 APP LAYOUT - The main routing if the application.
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

const AppLayout: React.FC<Props> = ({ className }) => {
     // === 🧠 DATA HOOKS ===
     const { mainPageNav } = useAppSelector(navState);

     // === 🎯 FUNCTIONS ===
     const renderMainPage = () => {
          switch (mainPageNav) {
               case 'LEVEL_PAGE':
                    return <LevelLayout />;
               case 'DAILY_PAGE':
                    return <DailyLayout />;
               case 'QUEST_PAGE':
                    return <QuestLayout />;
               default:
                    return <HomeLayout />;
          }
     };

     return (
          <div className={twMerge('flex', 'h-screen w-full', className)}>
               <NavbarLayout />
               <div className="view-full">{renderMainPage()}</div>
          </div>
     );
};

export default AppLayout;
