// 📦 LIBRARIES IMPORT
import Card from '@/shared/components/Background/Card';
import { Earth } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import CardTitle from '@/shared/components/Title/CardTitle';

/* ===================================================================== */
/*
🧩 HOM MOTIVATION - Add the motivational quote for the home.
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

const HOM_Motivation: React.FC<Props> = ({ className }) => {
     return (
          <Card className={twMerge('flex flex-col p-3', className)} containerTWName="flex-1">
               <CardTitle Icon={Earth} title="Motivation" />
               <div className="flex-center flex-1 flex-col gap-1">
                    <p className="text-md w-80 text-center italic">
                         "One small thing today will make tomorrow a little bit better"
                    </p>
                    <p className="text-xs font-semibold">Mark Twain</p>
               </div>
          </Card>
     );
};

export default HOM_Motivation;
