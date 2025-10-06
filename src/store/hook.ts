import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from './index';
import { store } from './index';

type RootState = ReturnType<typeof store.getState>;

// Use throughout your app instead of plain `useDispatch`/`useSelector`
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
