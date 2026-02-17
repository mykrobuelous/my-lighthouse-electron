import React from 'react';
import { twMerge } from 'tailwind-merge';

interface Props {
     progress: number; // decimal between 0 and 1
     className?: string;
}

const LoadingBar: React.FC<Props> = ({ progress, className }) => {
     const clamped = Math.max(0, Math.min(1, progress));
     const width = `${clamped * 100}%`;

     return (
          <div
               className={twMerge('bg-bar-empty h-3 w-25 overflow-hidden rounded-full', className)}
               role="progressbar"
               aria-valuemin={0}
               aria-valuemax={100}
               aria-valuenow={Math.round(clamped * 100)}
          >
               <div className="bg-bar-level h-full rounded-full transition-all" style={{ width }} />
          </div>
     );
};

export default LoadingBar;
