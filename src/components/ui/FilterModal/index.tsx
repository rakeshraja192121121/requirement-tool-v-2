import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Modal, Button } from 'turbify-ui-elements';
import CustomText from '../CustomText';
interface Props {
  isOpen: boolean;
  toggle: any;
  filterOptions: any;
  activeFilter: any;
  selected: any;
  setActiveFilter: (e: any) => void;
  handleFilterChange: (
    activeFilter: string,
    option: any,
    filterType: any
  ) => void;
  handleOnApplyFilter: (e: any) => void;
}

const index = ({
  isOpen,
  toggle,
  filterOptions,
  activeFilter,
  setActiveFilter,
  selected,
  handleFilterChange,
  handleOnApplyFilter,
}: Props) => {
  return (
    <Modal isVisible={isOpen} onClose={toggle}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3 }}
      >
        <CustomText
          headingLevel='h2'
          fontSize='20px'
          className={'mb-2'}
          fontWeight={'bold'}
        >
          Filter Categories
        </CustomText>

        <div className='flex w-full h-full'>
          <aside className='w-1/3 bg-gray-100 dark:bg-gray-900 border-r border-gray-300 p-4 rounded-md'>
            <ul className='space-y-2'>
              {filterOptions?.map((filter: any, index: number) => (
                <li
                  key={index}
                  className={`cursor-pointer hover:text-blue-600 font-medium ${
                    activeFilter === filter?.key ? 'text-blue-700' : ''
                  }`}
                  onClick={() => setActiveFilter(filter?.key)}
                >
                  {filter?.label}
                </li>
              ))}
            </ul>
          </aside>

          {/* Animated Right Panel */}
          <section className='w-2/3 px-6 flex flex-col gap-4'>
            <AnimatePresence mode='wait'>
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
                className='flex flex-col gap-4'
              >
                <h3 className='text-md font-semibold capitalize'>
                  {
                    filterOptions?.find((f: any) => f?.key === activeFilter)
                      ?.label
                  }{' '}
                  Options
                </h3>

                <div className='flex flex-col gap-2'>
                  {filterOptions
                    ?.find((f: any) => f?.key === activeFilter)
                    ?.options?.map((option: any) => {
                      const filterType = filterOptions?.find(
                        (f: any) => f?.key === activeFilter
                      )?.type;

                      const isSelected =
                        selected[activeFilter]?.includes(option);

                      return (
                        <label
                          key={option}
                          className='flex items-center gap-2 cursor-pointer'
                        >
                          <input
                            type={filterType}
                            name={activeFilter}
                            className={`form-${filterType}`}
                            checked={isSelected}
                            onChange={() =>
                              handleFilterChange(
                                activeFilter,
                                option,
                                filterType === 'radio'
                              )
                            }
                          />
                          {option}
                        </label>
                      );
                    })}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className='mt-auto'>
              <Button
                buttonName='Apply Filters'
                onClick={() => handleOnApplyFilter(selected)}
              />
            </div>
          </section>
        </div>
      </motion.div>
    </Modal>
  );
};

export default index;
