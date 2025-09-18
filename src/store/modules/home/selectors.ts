import { createSelector } from '@reduxjs/toolkit';
export const selectRaw = (state: any) => state.home;

export const selectData = createSelector([selectRaw], (home) => home?.data);
export const selectFilters = createSelector(
  [selectRaw],
  (home) => home?.filters
);

export const selectErrorMessage = createSelector(
  [selectRaw],
  (home) => home?.errorMessage
);

export const selectIsLoading = createSelector(
  [selectRaw],
  (home) => home?.isLoading
);
export const selectMessage = createSelector(
  [selectRaw],
  (home) => home?.message
);

const selectors = {
  selectRaw,
  selectData,
  selectFilters,
  selectMessage,
  selectIsLoading,
  selectErrorMessage,
};

export default selectors;
