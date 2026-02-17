// 📦 LIBRARIES IMPORT
import type { LucideIcon } from 'lucide-react';
import { forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 INPUT - Generic outside input component.
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
     className?: string;
     Icon?: LucideIcon;
     containerTWName?: string;
}

const Input = forwardRef<HTMLInputElement, Props>(
     ({ className, Icon, containerTWName, ...props }, ref) => {
          return (
               <div
                    className={twMerge(
                         'flex items-center gap-2',
                         'bg-input-outside border-stroke w-70 rounded-md border px-3 py-1',
                         containerTWName
                    )}
               >
                    {Icon && <Icon className="h-5 w-5" />}
                    <input
                         ref={ref}
                         {...props}
                         className={twMerge('w-full outline-none', className)}
                    />
               </div>
          );
     }
);

export default Input;
