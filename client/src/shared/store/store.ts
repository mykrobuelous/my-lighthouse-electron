import { configureStore } from '@reduxjs/toolkit/react';
import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux';
import navReducer from './reducers/navReducer';
import { api } from '../services/api';
/* ===================================================================== */
/*
🗂️ STORE - the store for the redux component.
📚 CONTENT
    1. 
*/

const store = configureStore({
     reducer: {
          nav: navReducer,
          [api.reducerPath]: api.reducer,
     },
     middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;

export const useAppDispatch = () => useDispatch();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
