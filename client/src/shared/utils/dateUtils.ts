/* ===================================================================== */
/*
/* 🛠️ DATE UTILS - Functions related to date */

export const formatDate = (iso: string): string => {
     if (!iso) return '';
     const parts = iso.split('-');
     if (parts.length !== 3) return '';
     const [y, m, d] = parts.map(Number);
     if (![y, m, d].every(Number.isFinite)) return '';
     const date = new Date(y, m - 1, d);
     if (isNaN(date.getTime())) return '';
     return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
};

export const formatDateToString = (date: Date) => {
     if (!(date instanceof Date) || isNaN(date.getTime())) return '';
     const y = date.getFullYear();
     const m = String(date.getMonth() + 1).padStart(2, '0');
     const d = String(date.getDate()).padStart(2, '0');
     return `${y}-${m}-${d}`;
};

export const sortByDate = <T extends Record<string, unknown>, K extends keyof T = 'date'>(
     arr: T[],
     key: K = 'date' as unknown as K,
     ascending = true
): T[] => {
     if (!Array.isArray(arr)) return [];
     const parseDate = (val: unknown): number => {
          if (typeof val !== 'string') return NaN;
          const parts = val.split('-');
          if (parts.length !== 3) return NaN;
          const [yStr, mStr, dStr] = parts; // expected format: YYYY-MM-DD
          const y = Number(yStr),
               m = Number(mStr),
               d = Number(dStr);
          if (![y, m, d].every(Number.isFinite)) return NaN;
          const dt = new Date(y, m - 1, d);
          return isNaN(dt.getTime()) ? NaN : dt.getTime();
     };

     return [...arr].sort((a, b) => {
          const ta = parseDate(a[key]);
          const tb = parseDate(b[key]);
          const aInvalid = Number.isNaN(ta);
          const bInvalid = Number.isNaN(tb);
          if (aInvalid && bInvalid) return 0;
          if (aInvalid) return 1;
          if (bInvalid) return -1;
          return ascending ? ta - tb : tb - ta;
     });
};
