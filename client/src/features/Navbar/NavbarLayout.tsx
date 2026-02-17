// 📦 LIBRARIES IMPORT
import AppLogo from '@/shared/components/AppLogo/AppLogo';
import { twMerge } from 'tailwind-merge';
import NAV_ItemsList from './containers/NAV_ItemsList';
import NAV_UserAccount from './containers/NAV_UserAccount';
import { useGetTestBackendQuery } from '@/shared/services/endpoints/testApi';

/* ===================================================================== */
/*
🧩 NAVBAR LAYOUT - Main layout for the navbar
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

const NavbarLayout: React.FC<Props> = ({ className }) => {
     const { data } = useGetTestBackendQuery();

     return (
          <div
               className={twMerge(
                    'flex flex-col',
                    'bg-background border-stroke h-full w-60 shrink-0 border-r-2',
                    className
               )}
          >
               <div className="border-stroke border-b-2">
                    <AppLogo />
               </div>
               <NAV_ItemsList />
               <div className="px-4 py-2">
                    <div className="rounded-sm bg-green-500 px-1 py-1 text-center text-black">
                         {data && data.backendEnabled === true ? (
                              <p className="font-bold">Backend Enabled</p>
                         ) : (
                              <p className="font-bold">Backend Disabled</p>
                         )}
                    </div>
               </div>
               <NAV_UserAccount />
          </div>
     );
};

export default NavbarLayout;
