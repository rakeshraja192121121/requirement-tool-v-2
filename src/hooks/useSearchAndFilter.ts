import { useState } from 'react';
interface searchFilterHookProps {
  searchInput: string;
  searchResults: string[];
}
export const useSearchAndFilter = (initialData: string[]) => {
  const initialState: searchFilterHookProps = {
    searchInput: '',
    searchResults: initialData,
  };
  const [searchState, setSearchState] = useState(initialState);
  const searchItems = (searchValue: string) => {
    const filteredData = initialData?.filter((item: any) =>
      Object.values(item)
        .join('')
        .toLowerCase()
        .includes(searchValue.toLowerCase())
    );
    setSearchState((previous) => ({
      ...previous,
      searchInput: searchValue,
      searchResults: filteredData,
    }));
  };
  const getDataToRender = () => {
    return searchState?.searchInput ? searchState?.searchResults : initialData;
  };
  return {
    searchState,
    searchItems,
    getDataToRender,
  };
};
