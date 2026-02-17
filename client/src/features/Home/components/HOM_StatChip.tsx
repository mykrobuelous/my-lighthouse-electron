// 📦 LIBRARIES IMPORT
import { COLOR_WHEEL, type ColorWheelKey } from '@/collection/constants/COLOR_WHEEL';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 STAT CHIP - Chip for stats in the daily item.
📶 INPUTS
    - 🔤 Value - value of the chip.
    - 🔤 Label - Label of the chip
    - 🔁 Color - Color of the chip.
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     value: number | string;
     label?: string;
     color: ColorWheelKey;
}

const HOM_StatChip: React.FC<Props> = ({ className, value, label, color }) => {
     return (
          <div
               className={twMerge(
                    'flex items-center gap-1',
                    'w-fit rounded-sm px-1',
                    COLOR_WHEEL[color].background,
                    className
               )}
          >
               <p className="text-xs text-black">{value}</p>
               {label && <p className="text-[8px] text-black uppercase">{label}</p>}
          </div>
     );
};

export default HOM_StatChip;
