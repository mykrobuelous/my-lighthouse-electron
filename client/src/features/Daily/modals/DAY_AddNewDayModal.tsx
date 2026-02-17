// 📦 LIBRARIES IMPORT
import { CalendarDays } from 'lucide-react';
import Calendar from 'react-calendar';
import { twMerge } from 'tailwind-merge';
import 'react-calendar/dist/Calendar.css';
import Button from '@/shared/components/Button/Button';
import { useState } from 'react';
import { formatDateToString } from '@/shared/utils/dateUtils';
import { useAddDayMutation, useGetDaysQuery } from '@/shared/services/endpoints/dayApi';
import Loading from '@/shared/components/Loading/Loading';
import useDisableDate from '@/shared/lib/react-calendar/useDisableDate';

/* ===================================================================== */
/*
🧩 ADD NEW DAY MODAL - Adding a new day for the application.
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

interface Props {
     className?: string;
     onCancelHandler: () => void;
}

const DAY_AddNewDayModal: React.FC<Props> = ({ className, onCancelHandler }) => {
     const [value, setValue] = useState<Value>(new Date());

     const { data: dayData } = useGetDaysQuery();

     const [addDay] = useAddDayMutation();

     const disabledDates = dayData ? dayData.map((dayItem) => dayItem.date) : [];

     const tileDisabled = useDisableDate(disabledDates);

     if (!dayData) return <Loading />;

     const onConfirmHandler = () => {
          const selectedDay = formatDateToString(value as Date);
          if (disabledDates.includes(selectedDay)) return;

          try {
               addDay({ date: selectedDay });
          } catch (error) {
               console.error('Failed to add Day', error);
          }
          onCancelHandler();
     };

     return (
          <div className={twMerge('flex flex-col', className)}>
               <div className="border-stroke flex items-center gap-2 border-b-2 px-4 py-2">
                    <CalendarDays className="h-10 w-10" />
                    <p className="text-2xl font-semibold">Add New Quests</p>
               </div>
               <div className="flex flex-col gap-4 p-4">
                    <div className="*:text-black">
                         <Calendar
                              className="rounded-lg"
                              onChange={setValue}
                              value={value}
                              tileDisabled={({ date }) => tileDisabled(date)}
                         />
                    </div>
               </div>
               <div className="border-stroke flex justify-end gap-2 border-t p-4">
                    <Button className="bg-button-cancel" onClick={onCancelHandler}>
                         Cancel
                    </Button>
                    <Button Icon={CalendarDays} onClick={onConfirmHandler}>
                         Add New Day
                    </Button>
               </div>
          </div>
     );
};

export default DAY_AddNewDayModal;
