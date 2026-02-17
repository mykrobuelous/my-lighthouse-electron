// 📦 LIBRARIES IMPORT
import type { LucideIcon } from 'lucide-react';
import { forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 INPUT - Generic outside input component.
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props extends React.SelectHTMLAttributes<HTMLSelectElement> {
     className?: string;
     Icon?: LucideIcon;
     containerTWName?: string;
     placeholder?: string;
     options: {
          value: string;
          label: string;
     }[];
}

const Select = forwardRef<HTMLSelectElement, Props>(
     ({ className, Icon, containerTWName, options, placeholder, ...props }, ref) => {
          return (
               <div
                    className={twMerge(
                         'flex items-center gap-2',
                         'bg-input-outside border-stroke w-70 rounded-md border px-3 py-1',
                         containerTWName
                    )}
               >
                    {Icon && <Icon className="h-5 w-5" />}
                    <select
                         ref={ref}
                         {...props}
                         className={twMerge('w-full outline-none', className)}
                    >
                         {placeholder && (
                              <option value="" className="bg-background-light text-text-secondary">
                                   {placeholder}
                              </option>
                         )}
                         {options.map((optionItem) => (
                              <option
                                   key={optionItem.value}
                                   className="bg-background-light"
                                   value={optionItem.value}
                              >
                                   {optionItem.label}
                              </option>
                         ))}
                    </select>
               </div>
          );
     }
);

export default Select;
