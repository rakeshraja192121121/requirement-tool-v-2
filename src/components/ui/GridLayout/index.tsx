import React, { useState } from 'react';
import { CustomText, Pills, SearchPagination } from '@/components';
import {
  AlertTriangleIcon,
  BriefcaseBusiness,
  CheckCircle2Icon,
  CircleAlert,
  Globe,
  HeartIcon,
  Mail,
  Monitor,
  SearchXIcon,
  Store,
  Users,
} from 'lucide-react';
import {
  AlertBadges,
  Button,
  Each,
  OverlaySpinner,
  toast,
  useMobileView,
} from 'turbify-ui-elements';
import { motion } from 'framer-motion';
import { useSearchAndFilter } from '@/hooks';
import Link from 'next/link';
type stateProps = {
  customData: any;
  page: number;
  isLoading: boolean;
};
const initialState: stateProps = {
  customData: [
    {
      id: 1,
      title: 'rana.com',
      url: 'https://website.com',
      description: 'Woocommerce hosting professional',
      isLiked: true,
      status: 'success',
      statusKey: 'active',
      createdAt: '2025-06-16T10:00:00Z',
      updatedAt: '2025-06-15T09:30:00Z',
      tags: ['Domain', 'Store', 'Access Manager', 'Check Mail', 'Hosting'],
      owner: {
        name: 'John Doe',
        email: 'john@website.com',
      },
      planType: 'Pro',
      region: 'US-East',
      traffic: 12000,
      uptime: '99.95%',
      sslEnabled: true,
      isActive: true,
    },
    {
      id: 2,
      title: 'PortfolioSite.io',
      url: 'https://portfoliosite.io',
      description: 'Creative portfolio for design projects',
      isLiked: false,
      status: 'warn',
      statusKey: 'alert',
      createdAt: '2024-11-20T14:10:00Z',
      updatedAt: '2025-06-10T08:45:00Z',
      tags: ['Domain', 'Store', 'Access Manager', 'Check Mail', 'Hosting'],

      owner: {
        name: 'Jane Smith',
        email: 'jane@portfoliosite.io',
      },
      planType: 'Basic',
      region: 'EU-West',
      traffic: 1500,
      uptime: '97.88%',
      sslEnabled: false,
      isActive: true,
    },
    {
      id: 3,
      title: 'NewsToday.net',
      url: 'https://newstoday.net',
      description: 'Daily news and updates',
      isLiked: true,
      status: 'error',
      statusKey: 'offline',
      createdAt: '2023-07-08T06:25:00Z',
      updatedAt: '2025-06-01T12:00:00Z',
      tags: ['Domain', 'Store', 'Access Manager', 'Check Mail', 'Hosting'],

      owner: {
        name: 'Alex Turner',
        email: 'alex@newstoday.net',
      },
      planType: 'Enterprise',
      region: 'US-Central',
      traffic: 56000,
      uptime: '92.34%',
      sslEnabled: true,
      isActive: true,
    },
    {
      id: 4,
      title: 'Shoply.biz',
      url: 'https://shoply.biz',
      description: 'Small business online store',
      isLiked: false,
      status: 'info',
      statusKey: 'active',
      createdAt: '2025-01-15T11:45:00Z',
      updatedAt: '2025-06-14T17:20:00Z',
      tags: ['Domain', 'Store', 'Access Manager', 'Check Mail', 'Hosting'],

      owner: {
        name: 'Emma Lee',
        email: 'emma@shoply.biz',
      },
      planType: 'Standard',
      region: 'Asia-Pacific',
      traffic: 8500,
      uptime: '99.75%',
      sslEnabled: true,
      isActive: true,
    },
    {
      id: 5,
      title: 'Shoply.biz',
      url: 'https://shoply.biz',
      description: 'Small business online store',
      isLiked: false,
      status: 'info',
      statusKey: 'active',
      createdAt: '2025-01-15T11:45:00Z',
      updatedAt: '2025-06-14T17:20:00Z',
      tags: ['Domain', 'Store', 'Access Manager', 'Check Mail', 'Hosting'],

      owner: {
        name: 'Emma Lee',
        email: 'emma@shoply.biz',
      },
      planType: 'Standard',
      region: 'Asia-Pacific',
      traffic: 8500,
      uptime: '99.75%',
      sslEnabled: true,
      isActive: true,
    },
    {
      id: 6,
      title: 'Shoply.biz',
      url: 'https://shoply.biz',
      description: 'Small business online store',
      isLiked: false,
      status: 'error',
      statusKey: 'cancelled',
      createdAt: '2025-01-15T11:45:00Z',
      updatedAt: '2025-06-14T17:20:00Z',
      tags: ['Domain', 'Store', 'Access Manager', 'Check Mail', 'Hosting'],

      owner: {
        name: 'Emma Lee',
        email: 'emma@shoply.biz',
      },
      planType: 'Standard',
      region: 'Asia-Pacific',
      traffic: 8500,
      uptime: '99.75%',
      sslEnabled: true,
      isActive: false,
    },
  ],
  page: 1,
  isLoading: false,
};

const Container = () => {
  const data = ['Status:Active', 'Sort:A-z'];
  const isMobileView = useMobileView();
  const [state, setState] = useState<stateProps>(initialState);
  const generateStatusUi = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle2Icon className='h-4 w-4 text-green-400' />;
      case 'warn':
        return <AlertTriangleIcon className='h-4 w-4 text-orange-400' />;
      case 'error':
        return <AlertTriangleIcon className='h-4 w-4 text-rose-600' />;
      default:
        return <CircleAlert className='h-4 w-4' />;
    }
  };
  const generateIcons = (status: string) => {
    switch (status) {
      case 'Domain':
        return <Globe className='h-4 w-4 text-blue-800' />;
      case 'Store':
        return <Store className='h-4 w-4 text-blue-800' />;
      case 'Hosting':
        return <Monitor className='h-4 w-4 text-blue-800' />;
      case 'Access Manager':
        return <Users className='h-4 w-4 text-blue-800' />;
      case 'Check Mail':
        return <Mail className='h-4 w-4 text-blue-800' />;
      default:
        return <CircleAlert className='h-4 w-4 text-blue-800' />;
    }
  };
  const handleActivation = (id: number) => {
    setState((prevState) => ({ ...prevState, isLoading: true }));
    const item = state?.customData?.find((item: any) => item?.id === id);
    if (!item) {
      toast.error(`Item with ID ${id} not found!`);
      return;
    }
    if (item.isActive) {
      toast.info(`Item with ID ${id} is already active!`);
      return;
    }

    setTimeout(() => {
      setState((prevState) => ({
        ...prevState,
        customData: prevState.customData.map((item: any) =>
          item.id === id
            ? {
                ...item,
                isActive: true,
                status: 'success',
                statusKey: 'active',
              }
            : item
        ),
        isLoading: false,
      }));
      toast.success(`Item with ID ${id} reactivated successfully!`);
    }, 500);
  };
  if (!state?.customData && state?.customData?.length === 0) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <p className='text-gray-500 font-bold text-xl'>No data available!</p>
      </div>
    );
  }
  const handleLike = (id: number) => {
    setState((prevState) => ({
      ...prevState,
      customData: prevState.customData.map((item: any) =>
        item.id === id ? { ...item, isLiked: !item.isLiked } : item
      ),
    }));
  };
  const { searchItems, searchState, getDataToRender } = useSearchAndFilter(
    state?.customData
  );
  const filteredData = getDataToRender() || [];
  const itemsPerPage = 6;
  const paginatedData = filteredData.slice(
    (state?.page - 1) * itemsPerPage,
    state?.page * itemsPerPage
  );
  return (
    <section className='p-6'>
      <SearchPagination
        searchedValue={searchState?.searchInput}
        pageNumber={(value) =>
          setState((prev) => ({
            ...prev,
            page: value,
          }))
        }
        itemsPerPage={itemsPerPage}
        totalPage={state?.customData?.length}
        handleOnInputText={(val) => searchItems(val)}
      />
      {!isMobileView && <Pills data={data} onClick={() => {}} />}
      {paginatedData?.length === 0 ? (
        <div className='flex flex-col p-6 items-center justify-center space-y-6 animate-fadeIn'>
          <SearchXIcon className='h-12 w-12 text-gray-500' />
          <CustomText
            headingLevel='h1'
            fontSize={'25px'}
            fontWeight={'bold'}
            className='text-center'
          >
            {searchState?.searchInput
              ? `Unable to find results for "${searchState?.searchInput}"`
              : `There’s nothing on page #${state?.page}`}
          </CustomText>
          <CustomText
            fontWeight={'normal'}
            fontSize={'16px'}
            className='text-center'
          >
            We couldn't find any results matching your search. Try using
            different keywords or check for spelling errors.
          </CustomText>
        </div>
      ) : (
        <div className='py-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          <Each
            of={paginatedData}
            render={(item: any, index: number) => {
              return (
                <div
                  className='relative w-full shadow-xs hover:shadow-lg cursor-pointer transition-all  p-4 w-full rounded-lg  shadow-md  relative z-0 bg-white dark:bg-gray-900 '
                  key={index}
                >
                  {!item.isActive && (
                    <div className='absolute inset-0 bg-gray/40 backdrop-blur-sm z-10 rounded-lg flex items-center justify-center'>
                      <Button
                        buttonName='Reactivate Now'
                        size='sm'
                        onClick={() => handleActivation(item?.id)}
                      />
                    </div>
                  )}

                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-3'>
                      <BriefcaseBusiness className='text-blue-800 h-7 w-7' />
                      <div>
                        <CustomText
                          headingLevel='h1'
                          fontWeight={'bold'}
                          fontSize={'18px'}
                          className='text-blue-800'
                        >
                          {item?.title}
                        </CustomText>
                        <CustomText
                          fontSize={'14px'}
                          fontWeight={'normal'}
                          className='text-gray-400'
                        >
                          {item?.description}
                        </CustomText>
                      </div>
                    </div>

                    <div className='flex flex-col items-end space-y-1'>
                      <motion.div
                        onClick={() => {
                          handleLike(item.id);
                        }}
                        className='cursor-pointer'
                        initial={{ scale: 1 }}
                        transition={{
                          type: 'spring',
                          stiffness: 300,
                          damping: 10,
                        }}
                        whileHover={{
                          scale: 1.3,
                        }}
                        whileTap={{
                          scale: 0.9,
                        }}
                      >
                        <HeartIcon
                          className={`h-5 w-5 ${
                            item.isLiked
                              ? 'text-yellow-500 fill-yellow-500'
                              : 'text-gray-400'
                          }`}
                        />
                      </motion.div>
                      <div className='flex items-center gap-2'>
                        <AlertBadges
                          rounded='lg'
                          label={item.statusKey}
                          type={item.status}
                        />
                        {generateStatusUi(item.status)}
                      </div>
                    </div>
                  </div>

                  <div className='py-2.5 grid grid-cols-3 gap-3'>
                    <Each
                      of={item?.tags}
                      render={(tag: string, tagIndex: number) => (
                        <Link
                          href='#'
                          key={tagIndex}
                          className='inline-flex items-center gap-2 rounded-lg bg-blue-50 px-2  py-1.5 text-xs font-semibold'
                        >
                          {generateIcons(tag)}
                          <CustomText
                            headingLevel='span'
                            fontSize={'12px'}
                            fontWeight={'semibold'}
                            className='truncate text-blue-800'
                          >
                            {tag}
                          </CustomText>
                        </Link>
                      )}
                    />
                  </div>
                </div>
              );
            }}
          />
        </div>
      )}

      {state?.isLoading && (
        <OverlaySpinner
          show={state?.isLoading}
          label='Great things take time...'
        />
      )}
    </section>
  );
};

export default Container;
