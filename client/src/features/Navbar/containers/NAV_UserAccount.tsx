// 📦 LIBRARIES IMPORT
import { UserCircle } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 NAV USER ACCOUNT - Contains the nav user for the navbar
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

const NAV_UserAccount: React.FC<Props> = ({ className }) => {
     return (
          <div className={twMerge('flex gap-2', 'border-stroke border-t-2 px-4 py-2', className)}>
               <UserCircle />
               <p className="font-semibold">Meg Franco Bacal</p>
          </div>
     );
};

export default NAV_UserAccount;
