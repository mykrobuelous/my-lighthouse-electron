// 📦 LIBRARIES IMPORT
import type { LucideIcon } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 NAV ITEM - Solo nav item for the navbar.
📶 INPUTS
    - 🔤 Item - The item for the nav item.
    - 🧩 Icon - Lucide icon for the nav item.
    - 🎯 On Click Handler - On Click for the nav items.
    - ✅ Is Selected - If the nav item is selected
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     item: string;
     Icon: LucideIcon;
     isSelected?: boolean;
     onClickHandler?: () => void;
}

const NAV_Item: React.FC<Props> = ({
     className,
     Icon,
     item,
     isSelected = false,
     onClickHandler = () => {},
}) => {
     return (
          <div
               className={twMerge(
                    'group flex items-center gap-2',
                    'rounded-xs px-2 py-1',
                    'hover:bg-background-light cursor-pointer transition-all',
                    isSelected ? 'bg-background-light' : '',
                    className
               )}
               onClick={onClickHandler}
          >
               <Icon
                    className={twMerge(
                         'text-text-secondary h-5 w-5 group-hover:text-white',
                         isSelected ? 'text-white' : ''
                    )}
                    strokeWidth={3}
               />
               <p
                    className={twMerge(
                         'text-text-secondary text-sm font-semibold group-hover:text-white',
                         isSelected ? 'text-white' : ''
                    )}
               >
                    {item}
               </p>
          </div>
     );
};

export default NAV_Item;
