// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';
import Button from '../Button/Button';
import { TriangleAlert, type LucideIcon } from 'lucide-react';

/* ===================================================================== */
/*
🧩 CONFIRM MODAL - It is the generic modal for action.
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     onCancelHandler: () => void;
     onConfirmHandler?: () => void;
     title?: string;
     Icon?: LucideIcon;
     message?: string;
     variant?: 'warning' | 'confirm';
}

const ConfirmModal: React.FC<Props> = ({
     className,
     onCancelHandler,
     onConfirmHandler,
     title = 'Confirm',
     message = 'Do you want to confirm your action?',
     Icon = TriangleAlert,
     variant = 'confirm',
}) => {
     return (
          <div className={twMerge('w-80', className)}>
               <div className={twMerge('flex items-center gap-2', 'px-4 py-2')}>
                    <Icon className="text-gen-red" />
                    <p className="text-gen-red text-2xl font-semibold">{title}</p>
               </div>
               <div className="border-stroke border-y-2 px-4 py-4">
                    <p className="text-sm">{message}</p>
               </div>
               <div className="flex justify-end gap-2 px-4 py-2">
                    <Button className="bg-button-cancel" onClick={onCancelHandler}>
                         Cancel
                    </Button>
                    <Button
                         className={variant === 'confirm' ? '' : 'bg-gen-red'}
                         onClick={onConfirmHandler}
                    >
                         Confirm
                    </Button>
               </div>
          </div>
     );
};

export default ConfirmModal;
