// 📦 LIBRARIES IMPORT
import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 CARD - Card where background has an opacity but items don't have.
📶 INPUTS
    - 🧩 Children - The children to the card.
    - 🔤 Background Classname - Classname of the background.
    - 🔤 Container Classname - Classname of the container.
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     children: ReactNode;
     backgroundTWName?: string;
     containerTWName?: string;
}

const Card: React.FC<Props> = ({ className, children, backgroundTWName, containerTWName }) => {
     return (
          <div
               className={twMerge(
                    'border-stroke item-shadow relative overflow-hidden rounded-lg border',
                    containerTWName
               )}
          >
               <div
                    className={twMerge('bg-card absolute inset-0 opacity-60', backgroundTWName)}
                    aria-hidden
               />
               <div className={twMerge('view-full relative', className)}>{children}</div>
          </div>
     );
};

export default Card;
