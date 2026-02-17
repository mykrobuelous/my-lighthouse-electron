// 📦 LIBRARIES IMPORT
import Background from '@/shared/components/Background/Background';
import { ScrollText } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import DAY_DayListView from './containers/DAY_DayListView';
import DAY_DayView from './containers/DAY_DayView';
import { useAppSelector } from '@/shared/store/store';
import { navState } from '@/shared/store/reducers/navReducer';

/* ===================================================================== */
/*
🧩 DAILY LAYOUT - Contains the daily layout page.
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

const DailyLayout: React.FC<Props> = ({ className }) => {
     const { selectedDayID } = useAppSelector(navState);

     return (
          <Background className={twMerge('flex flex-col gap-4', 'page-padding', className)}>
               <div className="flex items-center gap-2">
                    <ScrollText className="h-8 w-8" strokeWidth={2} />
                    <p className="text-4xl">Daily Progress</p>
               </div>
               {!selectedDayID ? <DAY_DayListView /> : <DAY_DayView />}
          </Background>
     );
};

export default DailyLayout;
