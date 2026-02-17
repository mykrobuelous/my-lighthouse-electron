// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';
import DAY_TotalSection from './DAY_TotalSection';
import DAY_MoodSection from './DAY_MoodSection';
import DAY_DailyQuestSection from './DAY_DailyQuestSection';
import DAY_QuestsSection from './DAY_QuestsSection';
import useOneDayData from '../hooks/useOneDayData';
import Loading from '@/shared/components/Loading/Loading';
import { formatDate } from '@/shared/utils/dateUtils';
import { ChevronLeft } from 'lucide-react';
import useNav from '@/features/Navbar/hooks/useNav';
import Button from '@/shared/components/Button/Button';
import { useModal } from '@/shared/context/ModalContext/useModal';
import ConfirmModal from '@/shared/components/Modals/ConfirmModal';
import { useRemoveDayMutation } from '@/shared/services/endpoints/dayApi';

/* ===================================================================== */
/*
🧩 DAY VIEW - View the details of a day.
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

const DAY_DayView: React.FC<Props> = ({ className }) => {
     const { dayData, questLogsData } = useOneDayData();
     const { setSelectedDay } = useNav();
     const { openModal, closeModal } = useModal();
     const [removeDay] = useRemoveDayMutation();

     if (!dayData) return <Loading />;

     const onDeleteDayHandler = () => {
          closeModal();
          setSelectedDay(null);
          removeDay(dayData.id);
     };

     return (
          <div className={twMerge('view-full flex flex-col gap-4 overflow-hidden', className)}>
               <div className="flex items-end gap-10">
                    <div className="flex items-center gap-2">
                         <ChevronLeft
                              className="h-6 w-6 cursor-pointer"
                              strokeWidth={3}
                              onClick={() => setSelectedDay(null)}
                         />
                         <p className="text-xl font-semibold">{formatDate(dayData.date)}</p>
                    </div>
                    <Button
                         className="bg-gen-red"
                         onClick={() =>
                              openModal(
                                   <ConfirmModal
                                        title="Delete Day"
                                        variant="warning"
                                        onCancelHandler={closeModal}
                                        message={`Are you sure you want to delete the entries for ${formatDate(dayData.date)}? This action cannot be undone.`}
                                        onConfirmHandler={onDeleteDayHandler}
                                   />
                              )
                         }
                    >
                         Delete Day
                    </Button>
               </div>
               <div className="flex gap-4">
                    <DAY_TotalSection
                         totalQuests={questLogsData?.length ?? 0}
                         stats={dayData.stats}
                    />
                    <DAY_MoodSection
                         dayID={dayData.id}
                         dayMood={dayData.mood}
                         dayMoodRemarks={dayData.moodRemarks}
                    />
               </div>
               <div className="flex flex-1 gap-4 overflow-hidden">
                    <div className="flex flex-1 flex-col gap-4 overflow-hidden">
                         <DAY_DailyQuestSection quests={questLogsData || []} dayID={dayData.id} />
                    </div>
                    <DAY_QuestsSection dayID={dayData.id} />
               </div>
          </div>
     );
};

export default DAY_DayView;
