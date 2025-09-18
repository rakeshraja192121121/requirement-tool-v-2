import React, { useState } from 'react';
import { Cards, Each } from 'turbify-ui-elements';
import { SearchPanel } from '@/components';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
interface choosePlanProps {
  arrayOfPlans: any;
}
const ChoosePlan = ({ arrayOfPlans }: choosePlanProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const nextCard = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % arrayOfPlans?.length);
  };
  const prevCard = () => {
    setCurrentIndex(
      (prevIndex) =>
        (prevIndex - 1 + arrayOfPlans.length) % arrayOfPlans?.length
    );
  };

  return (
    <section className='bg-blue-50 dark:bg-background p-6 w-full'>
      <h1 className='font-bold text-xl text-blue-800 uppercase'>
        Unlock More for Your Business
      </h1>
      <SearchPanel />
      <div className='py-6 relative overflow-hidden'>
        <motion.div
          className='flex space-x-6'
          drag='x'
          animate={{ x: -currentIndex * 400 }}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.1}
          whileTap={{ cursor: 'grabbing' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <Each
            of={arrayOfPlans}
            render={(item: any, index: number) => {
              return (
                <motion.div
                  key={index}
                  className='min-w-[400px]'
                  initial={{ opacity: 0, x: 200 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -200 }}
                  transition={{ type: 'spring', stiffness: 100, damping: 25 }}
                >
                  <Cards
                    type='UPSALES'
                    label={item?.title}
                    data={item?.data}
                    plan={item?.plan}
                    description={item?.description}
                    image={item?.image}
                    isRecommended={item?.isRecomended}
                  />
                </motion.div>
              );
            }}
          />
        </motion.div>

        <div className='absolute top-1/2 left-0 transform -translate-y-1/2 transition-all hover:scale-105'>
          <button
            className='bg-white p-2 rounded-full shadow-md'
            onClick={prevCard}
          >
            <ArrowLeft />
          </button>
        </div>
        <div className='absolute top-1/2 right-0 transform -translate-y-1/2 transition-all hover:scale-105'>
          <button
            className='bg-white p-2 rounded-full shadow-md'
            onClick={nextCard}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ChoosePlan;
