// 📦 LIBRARIES IMPORT
import type { DifficultyType } from '@/collection/data/data.types';
import Button from '@/shared/components/Button/Button';
import Input from '@/shared/components/Input/Input';
import Select from '@/shared/components/Input/Select';
import Loading from '@/shared/components/Loading/Loading';
import { useAddQuestMutation, useUpdateQuestMutation } from '@/shared/services/endpoints/questApi';
import { useGetStatsQuery } from '@/shared/services/endpoints/statApi';
import type { IDBrand } from '@/shared/types/utilTypes';
import { ScrollText } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 ADD QUEST MODAL - The modal for adding a new quests.
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     onCloseHandler: () => void;
     quests?: {
          questID: IDBrand;
          questName: string;
          xpReward: number;
          statId: IDBrand;
          difficulty: DifficultyType;
     };
}

type FormValues = {
     questName: string;
     xpReward: number;
     statId: string;
     difficulty: DifficultyType;
};

const QST_AddQuestModal: React.FC<Props> = ({ className, onCloseHandler, quests }) => {
     const { data: statData } = useGetStatsQuery();
     const [addQuest] = useAddQuestMutation();
     const [updateQuest] = useUpdateQuestMutation();
     const { control, handleSubmit } = useForm<FormValues>({
          defaultValues: {
               questName: quests?.questName || '',
               xpReward: quests?.xpReward || 10,
               statId: quests?.statId || (statData ? statData[0].id : ''),
               difficulty: quests?.difficulty || 'Light',
          },
          mode: 'onSubmit',
     });

     const onSubmit = async (data: FormValues) => {
          if (data.xpReward <= 0) return;

          if (!quests) {
               try {
                    await addQuest({
                         name: data.questName,
                         XPReward: data.xpReward,
                         difficulty: data.difficulty,
                         statID: data.statId as IDBrand,
                    });
                    toast.success(`${data.questName} quest added successfully!`);
               } catch (error) {
                    console.error('Failed to add quest:', error);
               }
          } else {
               try {
                    await updateQuest({
                         id: quests.questID,
                         name: data.questName,
                         XPReward: data.xpReward,
                         difficulty: data.difficulty,
                         statID: data.statId as IDBrand,
                    });
                    toast.success(`${data.questName} quest updated successfully!`);
               } catch (error) {
                    console.error('Failed to update quest:', error);
               }
          }

          onCloseHandler();
     };

     if (!statData) return <Loading />;

     return (
          <form className={twMerge('flex flex-col', className)} onSubmit={handleSubmit(onSubmit)}>
               <div className="border-stroke flex items-center gap-2 border-b-2 px-4 py-2">
                    <ScrollText className="h-10 w-10" />
                    <p className="text-2xl font-semibold">{`${quests ? 'Edit' : 'Add New'} Quest`}</p>
               </div>
               <div className="border-stroke flex flex-col gap-4 border-b-2 p-4">
                    <div className="flex flex-col gap-1">
                         <p className="input-label">Quest Name</p>
                         <Controller
                              name="questName"
                              control={control}
                              rules={{ required: 'Quest is required' }}
                              render={({ field }) => <Input {...field} containerTWName="w-full" />}
                         />
                    </div>
                    <div className="flex gap-4">
                         <div className="flex flex-col gap-1">
                              <p className="input-label">XP Reward</p>
                              <Controller
                                   name="xpReward"
                                   control={control}
                                   rules={{ required: 'XP Reward is required' }}
                                   render={({ field }) => (
                                        <Input
                                             {...field}
                                             containerTWName="w-20"
                                             type="number"
                                             value={
                                                  field.value !== undefined
                                                       ? String(field.value)
                                                       : ''
                                             }
                                             onChange={(e) =>
                                                  field.onChange(
                                                       Number((e.target as HTMLInputElement).value)
                                                  )
                                             }
                                        />
                                   )}
                              />
                         </div>
                         <div className="flex flex-col gap-1">
                              <p className="input-label">Stat</p>
                              <Controller
                                   name="statId"
                                   control={control}
                                   rules={{ required: 'Stat is required' }}
                                   render={({ field }) => (
                                        <Select
                                             {...field}
                                             options={statData.map((statItem) => ({
                                                  value: statItem.id,
                                                  label: statItem.name,
                                             }))}
                                             placeholder="Select a stat"
                                        />
                                   )}
                              />
                         </div>
                    </div>
                    <div>
                         <div className="flex flex-col gap-1">
                              <p className="input-label">Difficulty</p>
                              <Controller
                                   name="difficulty"
                                   control={control}
                                   render={({ field }) => (
                                        <Select
                                             {...field}
                                             options={[
                                                  { value: 'Light', label: 'Light' },
                                                  { value: 'Easy', label: 'Easy' },
                                                  { value: 'Medium', label: 'Medium' },
                                                  { value: 'Hard', label: 'Hard' },
                                                  { value: 'Extreme', label: 'Extreme' },
                                             ]}
                                        />
                                   )}
                              />
                         </div>
                    </div>
               </div>
               <div className="flex justify-end gap-3 px-4 py-2">
                    <Button className="bg-button-cancel" onClick={onCloseHandler}>
                         Cancel
                    </Button>
                    <Button type="submit">{`${quests ? 'Edit' : 'Add'} Quest`}</Button>
               </div>
          </form>
     );
};

export default QST_AddQuestModal;
