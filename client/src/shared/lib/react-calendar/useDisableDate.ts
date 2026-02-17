/* ===================================================================== */
/* 🔗 USE DISABLE DATE - Disabling date in react calendar */

const useDisableDate = (dates: string[]) => {
     const disableDates = new Set(dates.map((dateItem) => new Date(dateItem).setHours(0, 0, 0, 0)));

     const isDisabled = (date: Date) => {
          return disableDates.has(date.setHours(0, 0, 0, 0));
     };

     return isDisabled;
};

export default useDisableDate;
