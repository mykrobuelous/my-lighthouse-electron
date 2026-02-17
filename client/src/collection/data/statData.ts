import type { IDBrand } from '@/shared/types/utilTypes';
import type { StatType } from './data.types';
/* ===================================================================== */
/*
💾 STAT DATA - Stats data for the application.
📚 CONTENT
    1. 
*/

export const statData: StatType[] = [
     {
          id: 'STR001' as IDBrand,
          name: 'Strength',
          abv: 'STR',
          description: 'Quest that train physical health and fitness',
          motivationQuote:
               'Strength does not come from physical capacity. It comes from an indomitable will',
          color: 'red',
     },
     {
          id: 'INT002' as IDBrand,
          name: 'Intelligence',
          abv: 'INT',
          description: 'Quest that focus on career and personal development',
          motivationQuote: 'The mind is not a vessel to be filled but a fire to be ignited',
          color: 'yellow',
     },
     {
          id: 'PSY003' as IDBrand,
          name: 'Psyche',
          abv: 'PSY',
          description: 'Quest that enhance mental health and emotional well-being',
          motivationQuote:
               'You, yourself, as much as anybody in the entire universe, deserve your love and affection',
          color: 'purple',
     },
     {
          id: 'RES004' as IDBrand,
          name: 'Resilience',
          abv: 'RES',
          description: 'Quest that build adaptability and stress management skills',
          motivationQuote:
               'Do not judge me by my success, judge me by how many times I fell down and got back up again',
          color: 'green',
     },
];
