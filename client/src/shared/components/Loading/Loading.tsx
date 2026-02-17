// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';
import './Loading.css';

/* ===================================================================== */
/*
🧩 LOADING - Loading state for loading everything in app.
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

const Loading: React.FC<Props> = ({ className }) => {
     return (
          <div className={twMerge('view-full flex-center', className)}>
               <span className="loader"></span>
          </div>
     );
};

export default Loading;
