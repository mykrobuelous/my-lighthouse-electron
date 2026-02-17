// 📦 LIBRARIES IMPORT
import { type MoodType } from '@/collection/data/data.types';
import Card from '@/shared/components/Background/Card';
import Button from '@/shared/components/Button/Button';
import Input from '@/shared/components/Input/Input';
import CardTitle from '@/shared/components/Title/CardTitle';
import { useUpdateMoodForDayMutation } from '@/shared/services/endpoints/dayApi';
import type { IDBrand } from '@/shared/types/utilTypes';
import { Annoyed, Frown, Heart, Laugh, Meh, Smile } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 MOOD SECTION - Mood section input of the component
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     dayID: IDBrand;
     dayMood: MoodType | null;
     dayMoodRemarks: string | null;
}

const DAY_MoodSection: React.FC<Props> = ({ className, dayID, dayMood, dayMoodRemarks }) => {
     const [mood, setMood] = useState<MoodType>(dayMood || 'Neutral');
     const [moodRemarks, setMoodRemarks] = useState<string>(dayMoodRemarks || '');
     const [updateMood] = useUpdateMoodForDayMutation();

     const onMoodSelectHandler = (mood: MoodType) => {
          setMood(mood);
     };

     const onSaveMoodHandler = async () => {
          try {
               await updateMood({ dayID, mood, moodRemarks });
               toast.success('Mood updated successfully!');
          } catch (error) {
               console.error('Failed to update Mood', error);
          }
     };

     return (
          <Card className={twMerge('flex flex-col gap-3', 'p-3', className)}>
               <div className="flex items-center justify-between">
                    <CardTitle title="Mood" Icon={Heart} />
                    <div className="flex items-center gap-2">
                         <Frown
                              className={twMerge(
                                   'h-6 w-6 cursor-pointer',
                                   mood === 'Terrible' ? 'text-bright-yellow' : ''
                              )}
                              onClick={() => onMoodSelectHandler('Terrible')}
                         />
                         <Annoyed
                              className={twMerge(
                                   'h-6 w-6 cursor-pointer',
                                   mood === 'Sad' ? 'text-bright-yellow' : ''
                              )}
                              onClick={() => onMoodSelectHandler('Sad')}
                         />
                         <Meh
                              className={twMerge(
                                   'h-6 w-6 cursor-pointer',
                                   mood === 'Neutral' ? 'text-bright-yellow' : ''
                              )}
                              onClick={() => onMoodSelectHandler('Neutral')}
                         />
                         <Smile
                              className={twMerge(
                                   'h-6 w-6 cursor-pointer',
                                   mood === 'Happy' ? 'text-bright-yellow' : ''
                              )}
                              onClick={() => onMoodSelectHandler('Happy')}
                         />
                         <Laugh
                              className={twMerge(
                                   'h-6 w-6 cursor-pointer',
                                   mood === 'Amazing' ? 'text-bright-yellow' : ''
                              )}
                              onClick={() => onMoodSelectHandler('Amazing')}
                         />
                    </div>
               </div>
               <div className="flex gap-2">
                    <Input
                         placeholder="What is your mood for today?"
                         containerTWName="flex-1"
                         value={moodRemarks}
                         onChange={(e) => setMoodRemarks(e.target.value)}
                    />
                    <Button Icon={Heart} onClick={onSaveMoodHandler}>
                         Save
                    </Button>
               </div>
          </Card>
     );
};

export default DAY_MoodSection;
