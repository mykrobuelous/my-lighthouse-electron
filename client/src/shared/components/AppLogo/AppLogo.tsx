// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';
import AppLogoImage from '@/shared/assets/AppLogo.png';

/* ===================================================================== */
/*
🧩 APP LOGO - App logo for navbar.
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

const AppLogo: React.FC<Props> = ({ className }) => {
     return (
          <div className={twMerge('flex items-center', 'gap-2 px-4 py-2', className)}>
               <img src={AppLogoImage} alt="App Logo" className="h-8 w-8" />
               <p className="text-lg font-bold">My Lighthouse</p>
          </div>
     );
};

export default AppLogo;
