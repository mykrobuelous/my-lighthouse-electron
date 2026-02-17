// 📦 LIBRARIES IMPORT
import { COLOR_WHEEL, type ColorWheelKey } from '@/collection/constants/COLOR_WHEEL';
import { twMerge } from 'tailwind-merge';
import Card from '../Background/Card';

/* ===================================================================== */
/*
🧩 CHECKBOX - Generic checkbox for the component.
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     onClickHandler?: () => void;
     enabled?: boolean;
     label: string;
     color?: ColorWheelKey;
}

const CheckBox: React.FC<Props> = ({
     className,
     onClickHandler,
     enabled = false,
     label,
     color = 'blue',
}) => {
     return (
          <Card
               containerTWName="py-1 px-2"
               className={twMerge('flex items-center gap-2', className)}
          >
               <div
                    className={twMerge(
                         'flex-center h-6 w-6 cursor-pointer rounded-md border-2',
                         COLOR_WHEEL[color].border
                    )}
                    onClick={onClickHandler}
               >
                    {enabled && (
                         <div
                              className={twMerge(
                                   'h-3 w-3 rounded-xs',
                                   COLOR_WHEEL[color].background
                              )}
                         />
                    )}
               </div>
               <p>{label}</p>
          </Card>
     );
};

export default CheckBox;
