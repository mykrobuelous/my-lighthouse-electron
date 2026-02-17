// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';
import Background from '../Background/Background';

/* ===================================================================== */
/*
🧩 SCAFFOLD - Use for pages that are still under constructions.
📶 INPUTS
    - 🔤 Page - Page description for the page.
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     page: string;
}

const Scaffold: React.FC<Props> = ({ className, page }) => {
     return (
          <Background className="flex-center">
               <div
                    className={twMerge(
                         'bg-background h-fit w-100',
                         'rounded-lg',
                         'item-shadow',
                         className
                    )}
               >
                    <div className="border-stroke flex-center gap-2 border-b-2 py-2">
                         <p className="text-2xl font-bold">{`${page} Page`}</p>
                    </div>
                    <div className="modal-padding">
                         <p>This page is still under construction. Stay tune for more updates</p>
                    </div>
               </div>
          </Background>
     );
};

export default Scaffold;
