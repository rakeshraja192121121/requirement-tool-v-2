import { useCallback, useState } from 'react';
interface PaginationProps {
  totalItems: number;
  itemsPerPage: number;
}
export const usePagination = ({
  totalItems,
  itemsPerPage,
}: PaginationProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const handleAction = useCallback(
    (action: 'increment' | 'decrement') => {
      const page =
        action === 'increment'
          ? Math.min(currentPage + 1, itemsPerPage)
          : Math.max(currentPage - 1, 1);
      setCurrentPage(page);
      return page;
    },
    [currentPage]
  );

  return {
    totalPages,
    currentPage,
    handleAction,
  };
};
