// 📦 LIBRARIES IMPORT
import { Sun } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 HOME TOP GREETINGS - Contains the greetings on top.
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

const HOM_TopGreetings: React.FC<Props> = ({ className }) => {
     return (
          <div className={twMerge('', className)}>
               <div className="flex gap-2">
                    <p className="text-4xl font-light">Have An Amazing Day</p>
                    <Sun className="text-bar-level h-10 w-10" strokeWidth={2} />
               </div>
               <p className="text-2xl">Miko</p>
          </div>
     );
};

export default HOM_TopGreetings;
