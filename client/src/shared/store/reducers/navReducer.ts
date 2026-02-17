import { createSlice, type PayloadAction } from '@reduxjs/toolkit/react';
import type { RootState } from '../store';
import type { IDBrand } from '@/shared/types/utilTypes';
/* ===================================================================== */
/*
🗂️ NAV REDUCER - Use for navigation of the application.
📚 CONTENT
    1. 
*/

export type NavPageType = 'HOME_PAGE' | 'LEVEL_PAGE' | 'DAILY_PAGE' | 'QUEST_PAGE';

interface InitialState {
     mainPageNav: NavPageType;
     selectedDayID: IDBrand | null;
     selectedQuestID?: IDBrand | null;
}

export const initialState: InitialState = {
     mainPageNav: 'HOME_PAGE',
     selectedDayID: null,
     selectedQuestID: null,
};

const navReducer = createSlice({
     name: 'nav',
     initialState,
     reducers: {
          setPageMainPageNavAction: (state, action: PayloadAction<NavPageType>) => {
               state.mainPageNav = action.payload;
          },
          setSelectedDayAction: (state, action: PayloadAction<IDBrand | null>) => {
               state.selectedDayID = action.payload;
          },
          setSelectedQuestAction: (state, action: PayloadAction<IDBrand | null>) => {
               state.selectedQuestID = action.payload;
          },
     },
});

export const navState = (state: RootState) => state.nav;
export const { setPageMainPageNavAction, setSelectedDayAction, setSelectedQuestAction } =
     navReducer.actions;
export default navReducer.reducer;
