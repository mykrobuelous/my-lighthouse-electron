// 📦 LIBRARIES IMPORT
import type { LucideIcon } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 PAGE TITLE - Home page title
📶 INPUTS
    - 🧩 Icon - Icon for the component.
    - 🔤 Title - Title for the card.
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     Icon: LucideIcon;
     title: string;
}

const CardTitle: React.FC<Props> = ({ className, title, Icon }) => {
     return (
          <div className={twMerge('flex items-center gap-2', className)}>
               <Icon className="h-5 w-5" />
               <p className="text-sm font-semibold">{title}</p>
          </div>
     );
};

export default CardTitle;
