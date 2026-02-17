/* ===================================================================== */
/*
/* 🛠️ LEVEL UTILS - Anything regarding level ups */

export type LevelInfoType = {
     level: number;
     XPCurrent: number;
     XPNeeded: number;
};

export const getLevelInfo = (totalExp: number, baseExp = 50): LevelInfoType => {
     let level = 1;

     // find current level
     while (baseExp * (level + 1) * level <= totalExp) {
          level++;
     }

     const expToCurrent = baseExp * level * (level - 1);
     const expToNext = baseExp * (level + 1) * level;
     const XPCurrent = totalExp - expToCurrent;
     const XPNeeded = expToNext - expToCurrent;

     return {
          level,
          XPCurrent,
          XPNeeded,
     };
};
