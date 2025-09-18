import { useToggle } from '@/hooks';
import {
  FilterIcon,
  SearchIcon,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import React, { useState } from 'react';
import { ThemeSwitch, useMobileView } from 'turbify-ui-elements';
import { CustomText, FilterModal } from '@/components';
import { usePagination } from '@/hooks/usePagination';
type Props = {
  searchedValue: string;
  pageNumber: (e: any) => void;
  itemsPerPage: number;
  totalPage: number;
  handleOnInputText: (e: any) => void;
};

const initialState = {
  count: 1,
  activeFilter: 'status',
  selected: {
    status: [],
    sort: [],
    other: [],
  },
};

interface StateProps {
  count: number;
  activeFilter: string;
  selected: any;
}

const SearchPagination: React.FC<Props> = ({
  searchedValue,
  pageNumber,
  itemsPerPage,
  totalPage,
  handleOnInputText,
}) => {
  const { theme, setTheme } = useTheme();
  const isMobileView = useMobileView();
  const [state, setState] = useState<StateProps>(initialState);
  const [isOpen, toggle, , hide] = useToggle();
  const {
    currentPage,
    totalPages,
    handleAction,
  } = usePagination({
    totalItems: totalPage,
    itemsPerPage,
  });

  const handleInputText = (value: string) => {
    handleOnInputText(value);
  };

  const handleThemeChange = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };
  const filterOptions = [
    {
      key: 'status',
      label: 'Status',
      type: 'checkbox',
      options: ['Active', 'Inactive', 'Pending', 'Cancelled', 'Rejected'],
    },
    {
      key: 'sort',
      label: 'Sort',
      type: 'radio',
      options: ['Alphabetical', 'Date Created'],
    },
    {
      key: 'other',
      label: 'Other',
      type: 'checkbox',
      options: ['Show Archived', 'Show Favourite'],
    },
  ];

  const handleFilterChange = (
    filterKey: string,
    option: string,
    isRadio: boolean
  ) => {
    setState((prev) => {
      const prevOptions = prev?.selected[filterKey] || [];
      const updatedOptions = isRadio
        ? [option]
        : prevOptions?.includes(option)
        ? prevOptions?.filter((item: any) => item !== option)
        : [...prevOptions, option];

      return {
        ...prev,
        selected: {
          ...prev?.selected,
          [filterKey]: updatedOptions,
        },
      };
    });
  };

  const setActiveFilter = (key: string) => {
    setState((prev) => ({
      ...prev,
      activeFilter: key,
    }));
  };
  const handleOnApplyFilter = (val: any) => {
    console.log('val', val);
  };
  const handlePaginationAction = (e:any) => {
    const page = handleAction(e)
    pageNumber(page)
  }
  return (
    <React.Fragment>
      <div
        className={`flex ${
          isMobileView ? 'flex-col' : 'flex-row'
        } gap-4 md:justify-between md:items-center`}
      >
        <h1
          className={`font-bold ${
            isMobileView ? 'text-center' : ''
          } text-xl sm:text-2xl text-blue-800`}
        >
          MY SUBSCRIPTIONS
        </h1>

        <div
          className={`flex ${
            isMobileView ? 'flex-col' : 'flex-wrap'
          } gap-2 items-center justify-start md:justify-end`}
        >
          <div className='flex border rounded-lg overflow-hidden'>
            <input
              className='outline-none px-2'
              placeholder='Search your domain / business name'
              value={searchedValue}
              onChange={(e) => handleInputText(e.target.value)}
            />
            <button className='bg-blue-800 p-2 text-sm text-white'>
              <SearchIcon className='h-4 w-4' />
            </button>
          </div>

          <div className='flex items-center justify-between gap-2'>
            <button
              type='button'
              className='border rounded-lg p-2 hover:scale-105 transition-transform'
              aria-label='Filter'
              onClick={toggle}
            >
              <FilterIcon className='h-4 w-4' />
            </button>

            <button
              type='button'
              className='border rounded-lg p-2 hover:scale-105 transition-transform'
              aria-label='Previous Page'
              onClick={() => handlePaginationAction('decrement')}
            >
              <ChevronLeft className='h-4 w-4' />
            </button>

            <CustomText
              headingLevel='span'
              fontSize={'13px'}
              fontWeight={'semibold'}
            >
              {String(currentPage).padStart(2, '0')} – {itemsPerPage} of{' '}
              {totalPages}
            </CustomText>

            <button
              type='button'
              className='border rounded-lg p-2 hover:scale-105 transition-transform'
              aria-label='Next Page'
              onClick={() => handlePaginationAction('increment')}
            >
              <ChevronRight className='h-4 w-4' />
            </button>
            <ThemeSwitch theme={theme} handleThemeChange={handleThemeChange} />
          </div>
        </div>
      </div>
      {isOpen && (
        <FilterModal
          filterOptions={filterOptions}
          selected={state?.selected}
          handleFilterChange={handleFilterChange}
          setActiveFilter={setActiveFilter}
          isOpen={isOpen}
          toggle={toggle}
          activeFilter={state?.activeFilter}
          handleOnApplyFilter={handleOnApplyFilter}
        />
      )}
    </React.Fragment>
  );
};

export default SearchPagination;
