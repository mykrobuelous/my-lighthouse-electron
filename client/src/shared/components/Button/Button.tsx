// 📦 LIBRARIES IMPORT
import type { LucideIcon } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 BUTTON - Generic button for the application.
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
     className?: string;
     children: string;
     Icon?: LucideIcon;
     
}

const Button: React.FC<Props> = ({ className, children, Icon, ...props }) => {
     return (
          <button
               className={twMerge(
                    'flex items-center gap-2',
                    'bg-button-green rounded-sm px-4 py-1 font-semibold',
                    'item-shadow cursor-pointer',
                    className
               )}
               {...props}
          >
               {Icon && <Icon className="h-5 w-5" strokeWidth={2} />}
               {children}
          </button>
     );
};

export default Button;
