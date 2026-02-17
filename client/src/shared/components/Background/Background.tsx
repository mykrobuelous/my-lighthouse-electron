// 📦 LIBRARIES IMPORT
import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';
import BackgroundImage from '@/shared/assets/Background.png';

/* ===================================================================== */
/*
🧩 BACKGROUND - It sets the background for the component.
📶 INPUTS
    - 🧩 Children - The actual page contents.
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     children: ReactNode;
     background?: string;
}

const Background: React.FC<Props> = ({ className, children, background }) => {
     return (
          <div className={twMerge('view-full relative overflow-hidden')}>
               <img
                    src={background ?? BackgroundImage}
                    alt="background"
                    className="absolute inset-0 -z-10 h-full w-full scale-100 transform object-cover"
               />
               <div className={twMerge('relative z-10 h-full w-full', className)}>{children}</div>
          </div>
     );
};

export default Background;
