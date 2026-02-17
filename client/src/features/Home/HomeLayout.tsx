// 📦 LIBRARIES IMPORT
import Background from '@/shared/components/Background/Background';
import { twMerge } from 'tailwind-merge';
import HOM_TopGreetings from './containers/HOM_TopGreetings';
import HOM_Motivation from './containers/HOM_Motivation';
import HOM_Totals from './containers/HOM_Totals';
import HOM_Momentum from './containers/HOM_Momentum';
import HOM_Quests from './containers/HOM_Quests';
import BackgroundImage from '@/shared/assets/Background Forest.png';

/* ===================================================================== */
/*
🧩 HOME PAGE LAYOUT - The layout of the home page;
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

const HomeLayout: React.FC<Props> = ({ className }) => {
     return (
          <Background
               className={twMerge('flex flex-col gap-4', 'view-full', 'page-padding', className)}
               background={BackgroundImage}
          >
               <HOM_TopGreetings />
               <div className="flex flex-1 gap-4 overflow-hidden">
                    <div className="flex flex-1 flex-col gap-4">
                         <HOM_Motivation />
                         <HOM_Totals />
                    </div>
                    <HOM_Momentum />
                    <HOM_Quests />
               </div>
          </Background>
     );
};

export default HomeLayout;
