// 📦 LIBRARIES IMPORT
import type { DifficultyType } from '@/collection/data/data.types';
import { Star } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*
🧩 DIFFICULTY STAR - Makes the star difficulty bright.
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     className?: string;
     difficulty: DifficultyType;
     size?: 'sm' | 'lg';
}

const DifficultyStar: React.FC<Props> = ({ className, difficulty, size = 'sm' }) => {
     return (
          <div className={twMerge('flex gap-1', className)}>
               {(() => {
                    const counts: Record<DifficultyType, number> = {
                         Light: 1,
                         Easy: 2,
                         Medium: 3,
                         Hard: 4,
                         Extreme: 5,
                    };
                    const filled = counts[difficulty] ?? 0;
                    return Array.from({ length: 5 }).map((_, i) => (
                         <Star
                              key={i}
                              className={twMerge(
                                   size === 'sm' ? 'h-4 w-4' : 'h-6 w-6',
                                   i < filled ? 'text-bright-yellow' : undefined
                              )}
                         />
                    ));
               })()}
          </div>
     );
};

export default DifficultyStar;

// export type DifficultyType = 'Light' | 'Easy' | 'Medium' | 'Hard' | 'Extreme';
