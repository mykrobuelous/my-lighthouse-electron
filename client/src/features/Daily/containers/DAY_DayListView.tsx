// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';
import Input from '@/shared/components/Input/Input';
import { CalendarDays, Search } from 'lucide-react';
import Button from '@/shared/components/Button/Button';
import { useModal } from '@/shared/context/ModalContext/useModal';
import DAY_AddNewDayModal from '../modals/DAY_AddNewDayModal';
import { useGetDaysQuery } from '@/shared/services/endpoints/dayApi';
import Loading from '@/shared/components/Loading/Loading';
import DAY_DayItem from '../components/DAY_DayItem';
import { formatDate } from '@/shared/utils/dateUtils';
import useNav from '@/features/Navbar/hooks/useNav';

/* ===================================================================== */
/*
🧩 DAILY LIST - List of days for the daily layout.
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

const DAY_DayListView: React.FC<Props> = ({ className }) => {
     const { data: dayData } = useGetDaysQuery();

     const { openModal, closeModal } = useModal();
     const { setSelectedDay } = useNav();

     if (!dayData) return <Loading />;

     return (
          <div className={twMerge('flex flex-1 flex-col gap-3 overflow-hidden', className)}>
               <Input Icon={Search} placeholder="Search" />
               <div className={twMerge('flex w-150 flex-1 flex-col gap-2 overflow-y-scroll')}>
                    {[...dayData].reverse().map((dayItem) => {
                         return (
                              <DAY_DayItem
                                   key={dayItem.id}
                                   date={formatDate(dayItem.date)}
                                   stats={dayItem.stats}
                                   onClickHandler={() => setSelectedDay(dayItem.id)}
                              />
                         );
                    })}
               </div>
               <div>
                    <Button
                         Icon={CalendarDays}
                         onClick={() =>
                              openModal(<DAY_AddNewDayModal onCancelHandler={closeModal} />)
                         }
                    >
                         Add New Day
                    </Button>
               </div>
          </div>
     );
};

export default DAY_DayListView;
