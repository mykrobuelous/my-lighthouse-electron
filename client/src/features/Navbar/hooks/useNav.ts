/* ===================================================================== */
/* 🔗 USE NAV - All navigation actions are created here. */

import {
     setPageMainPageNavAction,
     setSelectedDayAction,
     setSelectedQuestAction,
     type NavPageType,
} from '@/shared/store/reducers/navReducer';
import { useAppDispatch } from '@/shared/store/store';
import type { IDBrand } from '@/shared/types/utilTypes';

const useNav = () => {
     const dispatch = useAppDispatch();

     const setMainPageNav = (page: NavPageType) => {
          dispatch(setPageMainPageNavAction(page));
     };

     const setSelectedDay = (id: IDBrand | null) => {
          dispatch(setSelectedDayAction(id));
     };

     const setSelectedQuest = (id: IDBrand | null) => {
          dispatch(setSelectedQuestAction(id));
     };

     return { setMainPageNav, setSelectedDay, setSelectedQuest };
};

export default useNav;
