'use client';

import React, { useState } from 'react';
import { useTheme } from 'next-themes';
import {
  AlertBadges,
  Button,
  Modal,
  OverlaySpinner,
  ThemeSwitch,
  toast,
  Tooltip,
  Sidebar,
  TextInput,
  TextArea,
  Cards,
  Radio,
  Badges,
  Each,
} from 'turbify-ui-elements';
import CheckboxGroup from './client/ChceboxGroup';
import { GradientCard, GridLayout } from '@/components';
import { Logo, Rounded } from '@/assets';
import { CircleAlertIcon } from 'lucide-react';
const COMPONENTS = [
  'Alerts',
  'Typography',
  'Toasts',
  'Modal',
  'Loader',
  'Buttons',
  'Sidebar',
  'Checkbox',
  'Radio',
  'Text Input',
  'Text Area',
  'Badges',
  'Cards',
  'Tooltip',
];
const Playground = () => {
  const { theme, setTheme } = useTheme();
  const [active, setActive] = useState('Alerts');
  const [showModal, setShowModal] = useState(false);
  const [value, setValue] = useState('a');
  const [isLoading, setIsLoading] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [errors, setErrors] = React.useState<{
    email?: string;
    password?: string;
  }>({});
  const [state, setState] = useState({
    email: '',
    password: '',
    showPassword: true,
    passwordStrength: 0,
  });
  const simulateLoading = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  const simulateToasts = () => {
    toast.success('Success Toast: Operation completed successfully!');
    toast.error('Error Toast: Something went wrong.');
    toast.info('Info Toast: Here is some information for you.');
    toast.warn('Warning Toast: Be careful with this action.');
  };

  const handleComponentSwitch = (comp: string) => {
    setActive(comp);
    // toast.info(`${comp} Component Activated`);
  };
  const handleShowPassword = () => {
    setState((prev) => ({
      ...prev,
      showPassword: !prev.showPassword,
    }));
  };
  const calculatePasswordStrength = (password: string) => {
    let score = 0;
    if (password.length > 8) score++;
    if (password.length > 12) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;
    setState((prev) => ({
      ...prev,
      passwordStrength: score,
    }));
  };
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { email?: string; password?: string } = {};

    if (!state.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(state.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!state.password) {
      newErrors.password = 'Password is required';
    } else if (state.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      toast.success('Login successful!');
      // You can add your login logic here
      console.log('Form Submitted:', state);
    }
  };

  const typography = [
    // Display Styles
    {
      label: 'Display-1 Title Case',
      className: 'display-1-title',
      text: 'Display-1',
    },
    {
      label: 'Display-1 All Caps',
      className: 'display-1-caps',
      text: 'DISPLAY-1',
    },
    {
      label: 'Display-2 Title Case',
      className: 'display-2-title',
      text: 'Display-2',
    },
    {
      label: 'Display-2 All Caps',
      className: 'display-2-caps',
      text: 'DISPLAY-2',
    },
    {
      label: 'Display-3 Title Case',
      className: 'display-3-title',
      text: 'Display-3',
    },
    {
      label: 'Display-3 All Caps',
      className: 'display-3-caps',
      text: 'DISPLAY-3',
    },
    {
      label: 'Display-4 Title Case',
      className: 'display-4-title',
      text: 'Display-4',
    },
    {
      label: 'Display-4 All Caps',
      className: 'display-4-caps',
      text: 'DISPLAY-4',
    },

    // Heading Styles
    { label: 'Heading-1 Bold', className: 'heading-1-bold', text: 'Heading-1' },
    {
      label: 'Heading-1 Semi Bold',
      className: 'heading-1-semibold',
      text: 'Heading-1',
    },
    {
      label: 'Heading-1 Medium',
      className: 'heading-1-medium',
      text: 'Heading-1',
    },
    {
      label: 'Heading-1 Normal',
      className: 'heading-1-normal',
      text: 'Heading-1',
    },

    { label: 'Heading-2 Bold', className: 'heading-2-bold', text: 'Heading-2' },
    {
      label: 'Heading-2 Semi Bold',
      className: 'heading-2-semibold',
      text: 'Heading-2',
    },
    {
      label: 'Heading-2 Medium',
      className: 'heading-2-medium',
      text: 'Heading-2',
    },
    {
      label: 'Heading-2 Normal',
      className: 'heading-2-normal',
      text: 'Heading-2',
    },

    { label: 'Heading-3 Bold', className: 'heading-3-bold', text: 'Heading-3' },
    {
      label: 'Heading-3 Semi Bold',
      className: 'heading-3-semibold',
      text: 'Heading-3',
    },
    {
      label: 'Heading-3 Medium',
      className: 'heading-3-medium',
      text: 'Heading-3',
    },
    {
      label: 'Heading-3 Normal',
      className: 'heading-3-normal',
      text: 'Heading-3',
    },

    { label: 'Heading-4 Bold', className: 'heading-4-bold', text: 'Heading-4' },
    {
      label: 'Heading-4 Semi Bold',
      className: 'heading-4-semibold',
      text: 'Heading-4',
    },
    {
      label: 'Heading-4 Medium',
      className: 'heading-4-medium',
      text: 'Heading-4',
    },
    {
      label: 'Heading-4 Normal',
      className: 'heading-4-normal',
      text: 'Heading-4',
    },

    // Body Styles
    {
      label: 'Body-1 Extra Bold',
      className: 'body-1 weight-extrabold',
      text: 'This is body-1',
    },
    {
      label: 'Body-1 Bold',
      className: 'body-1 weight-bold',
      text: 'This is body-1',
    },
    {
      label: 'Body-1 Semi Bold',
      className: 'body-1 weight-semibold',
      text: 'This is body-1',
    },
    {
      label: 'Body-1 Medium',
      className: 'body-1 weight-medium',
      text: 'This is body-1',
    },
    {
      label: 'Body-1 Underlined',
      className: 'body-1 underline',
      text: 'This is body-1',
    },

    {
      label: 'Body-2 Extra Bold',
      className: 'body-2 weight-extrabold',
      text: 'This is body-2',
    },
    {
      label: 'Body-2 Bold',
      className: 'body-2 weight-bold',
      text: 'This is body-2',
    },
    {
      label: 'Body-2 Semi Bold',
      className: 'body-2 weight-semibold',
      text: 'This is body-2',
    },
    {
      label: 'Body-2 Medium',
      className: 'body-2 weight-medium',
      text: 'This is body-2',
    },
    {
      label: 'Body-2 Underlined',
      className: 'body-2 underline',
      text: 'This is body-2',
    },

    // Caption Styles
    {
      label: 'Caption Bold',
      className: 'caption weight-bold',
      text: 'This is caption',
    },
    {
      label: 'Caption Semi Bold',
      className: 'caption weight-semibold',
      text: 'This is caption',
    },
    {
      label: 'Caption Medium',
      className: 'caption weight-medium',
      text: 'This is caption',
    },
    {
      label: 'Caption Underlined',
      className: 'caption underline',
      text: 'This is caption',
    },
  ];

  const renderComponent = () => {
    switch (active) {
      case 'Typography':
        return (
          <div className='p-6 font-figtree'>
            <h2 className='text-2xl font-semibold mb-4'>Typography Styles</h2>
            <table className='w-full table-auto border-collapse border border-gray-300'>
              <thead>
                <tr className='bg-gray-100'>
                  <th className='border border-gray-300 px-4 py-2 text-left'>
                    Class Name
                  </th>
                  <th className='border border-gray-300 px-4 py-2 text-left'>
                    Preview
                  </th>
                </tr>
              </thead>
              <tbody>
                {typography.map((item, idx) => (
                  <tr key={idx} className='even:bg-gray-50'>
                    <td className='border border-gray-300 px-4 py-2 font-mono text-sm text-gray-700'>
                      {item.className}
                    </td>
                    <td className='border border-gray-300 px-4 py-2'>
                      <span className={item.className}>{item.text}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'Alerts':
        return (
          <div>
            <h2 className='text-2xl font-semibold mb-2'>Alerts</h2>
            <p className='text-xl text-gray-500 dark:text-white mb-2'>
              Use alert badges to display contextual messages to users.
            </p>
            <div className='flex gap-4 flex-wrap'>
              <AlertBadges type='success' label='Success' />
              <AlertBadges type='error' label='Error' />
              <AlertBadges type='info' label='Info' />
              <AlertBadges type='warn' label='Warning' />
            </div>
          </div>
        );
      case 'Toasts':
        return (
          <div>
            <h2 className='text-2xl font-semibold mb-2'>Toasts</h2>
            <p className='text-xl text-gray-500 dark:text-white mb-2'>
              Use toast notifications for real-time alerts and messages.
            </p>
            <div className='flex w-32'>
              {' '}
              {/* w-32 means width: 8rem (128px) */}
              <Button onClick={simulateToasts}> Show Toasts</Button>
            </div>
          </div>
        );
      case 'Modal':
        const handleCancel = () => {
          setShowModal(false);
        };
        const handleConfirm = () => {
          //confirm action
          setShowModal(false);
        };
        return (
          <div>
            <h2 className='text-2xl font-semibold mb-2'>Modal</h2>
            <p className='text-xl text-gray-500 dark:text-white mb-2'>
              Modals let you overlay content and require user action.
            </p>
            <Button
              onClick={() => {
                setShowModal(true);
              }}
            >
              Open Popup
            </Button>
            <div className='flex w-32'>
              {' '}
              {/* w-32 means width: 8rem (128px) */}
              <Modal
                confirmText='Confirm'
                showClose={true}
                onCancel={handleCancel}
                onConfirm={handleConfirm}
                open={showModal}
                onOpenChange={setShowModal}
                title='Modal Dialog'
                cancelText='Cancel'
              >
                <div className='body-1'>Are you srue you want to confirm ?</div>
              </Modal>
            </div>
          </div>
        );
      case 'Loader':
        return (
          <div>
            <h2 className='text-2xl font-semibold mb-2'>Loader</h2>
            <p className='text-xl text-gray-500 dark:text-white mb-2'>
              Use spinners to show loading states during asynchronous tasks.
            </p>
            <div className='flex w-32'>
              <Button onClick={simulateLoading}>Start Loading</Button>
            </div>
            <OverlaySpinner show={isLoading} label='Loading...' />
          </div>
        );
      case 'Buttons':
        const variants = [
          'primary',
          'secondary',
          'cancel',
          'tertiary',
          'tertiary-white',
          'error',
          'success',
        ] as const;
        const sizes = ['xsm', 'sm', 'md', 'lg', 'xl', '2xl'] as const;
        return (
          <div className='space-y-6 font-figtree'>
            <h2 className='text-2xl font-semibold'>Turbify Buttons</h2>
            <p className='text-lg text-gray-600 dark:text-white'>
              This shows all combinations of button variants, sizes, and icon
              styles.
            </p>

            {variants.map((variant) => (
              <div key={variant}>
                <h3 className='text-xl font-medium'> variant="{variant}"</h3>
                <div className='flex flex-col gap-4'>
                  {sizes.map((size) => (
                    <div
                      key={size}
                      className='flex flex-wrap gap-4 items-center'
                    >
                      <Button variant={variant} size={size}>
                        {`${size}`}
                      </Button>
                      <Button variant={variant} size={size} iconLeft={true}>
                        {`${size} iconLeft`}
                      </Button>
                      <Button variant={variant} size={size} iconRight={true}>
                        {`${size} iconRight`}
                      </Button>
                      <Button variant={variant} size={size} disabled>
                        {`${size} disabled`}
                      </Button>
                      <Button
                        variant={variant}
                        size={size}
                        iconLeft={true}
                        iconOnly
                      />
                      <Button
                        variant={variant}
                        size={size}
                        iconRight={true}
                        iconOnly
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );
      case 'Sidebar':
        return (
          <div>
            <h2 className='text-2xl font-semibold mb-2'>Sidebar</h2>
            <p className='text-xl text-gray-500 dark:text-white mb-2'>
              Sidebars can be used for navigation or additional content.
            </p>
            <div className='flex w-32'>
              <Button onClick={() => setShowSidebar(true)}>sideBar</Button>
            </div>

            {showSidebar && (
              <Sidebar
                isVisible={showSidebar}
                onClose={() => setShowSidebar(false)}
                logo={Logo.src}
                title=''
                position='left'
              >
                <div className='p-4'>
                  <p>This is a sidebar with custom content.</p>
                  <Button onClick={() => setShowSidebar(false)}>close</Button>
                </div>
              </Sidebar>
            )}
          </div>
        );
      case 'Checkbox':
        return (
          <div>
            <h2 className='text-2xl font-semibold mb-2'>Checkboxes</h2>
            <p className='text-xl text-gray-500 dark:text-white mb-2'>
              Checkbox inputs
            </p>
            <CheckboxGroup
              options={[
                { label: 'Apple', value: 'apple' },
                { label: 'Banana', value: 'banana' },
                { label: 'Cherry', value: 'cherry' },
                { label: 'Date', value: 'date' },
              ]}
              size='2xl'
              onChange={(selected) => console.log('Selected:', selected)}
            />
          </div>
        );
      case 'Radio':
        const options = [
          { label: 'Option A', value: 'a' },
          { label: 'Option B', value: 'b' },
          { label: 'Option C', value: 'c' },
        ];

        return (
          <div>
            <h2 className='text-2xl font-semibold mb-2'>Radio Group</h2>
            <p className='text-xl text-gray-500 dark:text-white mb-2'>
              Radio Group Vertical
            </p>
            <div className='p-4'>
              <Radio
                options={options}
                value={value}
                onChange={setValue}
                size='md'
                orientation='vertical'
              />
            </div>
            <p className='text-xl text-gray-500 dark:text-white mb-2'>
              Radio Group Horizontal
            </p>
            <div className='p-4'>
              <Radio
                options={options}
                value={value}
                onChange={setValue}
                size='md'
                orientation='horizontal'
              />
            </div>
          </div>
        );
      case 'Text Input':
        return (
          <form onSubmit={handleSubmit} className='space-y-4 max-w-md'>
            <h2 className='text-2xl font-semibold mb-2'>Text Input</h2>
            <p className='text-xl text-gray-500 dark:text-white mb-2'>
              Text inputs allow users to enter short, single-line data.
            </p>

            <div>
              <TextInput
                placeholder='Enter your email'
                value={state.email}
                type='text'
                rounded='lg'
                error={errors?.email}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    email: e.target.value,
                  }))
                }
              />
            </div>

            <div>
              <TextInput
                placeholder='Enter your password'
                value={state.password}
                type={state?.showPassword ? 'password' : 'text'}
                showEye={true}
                rounded='lg'
                error={errors?.password}
                onChange={(e) => {
                  const val = e.target.value;
                  setState((prev) => ({
                    ...prev,
                    password: val,
                  }));
                  calculatePasswordStrength(val);
                }}
                passwordStrength={state.passwordStrength}
                handleShowPassword={handleShowPassword}
              />
            </div>

            <Button type='submit'>Login</Button>
          </form>
        );
      case 'Text Area':
        return (
          <div>
            <h2 className='text-2xl font-semibold mb-2'>Text Area</h2>
            <p className='text-xl text-gray-500 dark:text-white mb-2'>
              Text areas are ideal for multi-line inputs such as messages.
            </p>
            <TextArea label='Your Message' />
          </div>
        );
      case 'Tooltip':
        return (
          <div className='space-y-6'>
            <h2 className='text-2xl font-semibold mb-2'>Text Area</h2>
            <p className='text-xl text-gray-500 dark:text-gray-300 mb-4'>
              Text areas allow users to enter longer multi-line input. Tooltips
              provide helpful context on hover or focus.
            </p>

            {/* Textarea with tooltip on label */}
            <label
              htmlFor='message'
              className='block mb-1 font-medium flex items-center gap-1'
            >
              Message
              <Tooltip message='Please enter your  message here.'>
                <span className='cursor-help text-blue-600'>
                  <CircleAlertIcon className='h-4 w-4' />
                </span>
              </Tooltip>
            </label>
            <textarea
              id='message'
              rows={4}
              className='w-full rounded-md border border-gray-300 dark:border-gray-600 p-2 text-gray-900 dark:text-gray-100'
              placeholder='Write your message...'
            />

            {/* Tooltip on button */}
            <Tooltip message='This is a tooltip on a button'>
              <Button size='lg'>hover on me</Button>
            </Tooltip>

            {/* Disabled textarea with tooltip */}
            <div>
              <label
                htmlFor='disabled-textarea'
                className='block mb-1 font-medium'
              >
                Disabled Input
              </label>
              <Tooltip message='disabled due to your account settings.'>
                <textarea
                  id='disabled-textarea'
                  rows={3}
                  disabled
                  className='w-full rounded-md border border-gray-300 dark:border-gray-600 p-2 bg-gray-100 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
                  placeholder='Disabled input'
                />
              </Tooltip>
            </div>

            {/* Tooltip examples with different positions */}
            <div className='flex gap-4 mt-4'>
              <Tooltip message='Tooltip a disabled button'>
                <Button disabled={true}>Disabled Button</Button>
              </Tooltip>
              <Tooltip message='Tooltip a dummy'>
                <Button isLoading={true}>Loading Button</Button>
              </Tooltip>
            </div>
          </div>
        );
      case 'Badges':
        return (
          <div>
            <h2 className='text-2xl font-semibold mb-2'>Badges</h2>
            <p className='text-xl text-gray-500 dark:text-white mb-2'>
              Badges are small indicators for status or metadata.
            </p>

            <div className='flex flex-wrap gap-2 mb-2'>
              <Badges color='bg-rose-600' href='#'>
                <p>Rose</p>
              </Badges>
              <Badges color='bg-blue-600' href='#'>
                <p>Blue</p>
              </Badges>
              <Badges color='bg-green-600' href='#'>
                <p>Green</p>
              </Badges>
              <Badges color='bg-yellow-500' href='#'>
                <p>Yellow</p>
              </Badges>
              <Badges color='bg-purple-600' href='#'>
                <p>Purple</p>
              </Badges>
            </div>

            <div className='flex flex-wrap gap-2 mb-2'>
              <Badges href='#' color='bg-green-500'>
                <p>Success</p>
              </Badges>
              <Badges href='#' color='bg-yellow-400'>
                <p>Warning</p>
              </Badges>
              <Badges href='#' color='bg-red-500'>
                <p>Error</p>
              </Badges>
              <Badges href='#' color='bg-gray-500'>
                <p>Neutral</p>
              </Badges>
            </div>

            <div className='flex flex-wrap gap-2'>
              <Badges href='#' color='bg-indigo-600'>
                <p>🔔 Alert</p>
              </Badges>
              <Badges href='#' color='bg-teal-500'>
                <p>📦 Package</p>
              </Badges>
              <Badges href='#' color='bg-pink-500'>
                <p>❤️ Like</p>
              </Badges>
            </div>
          </div>
        );

      case 'Cards':
        const arrayOfPlans = [
          {
            id: 0,
            title: 'Website Design',
            plan: 'Standard',
            description:
              'A starter website design package for small businesses.',
            data: [
              '5-page custom website',
              'Responsive design',
              'Basic SEO setup',
              '1 design revision',
              'Email/contact form integration',
            ],
            isRecomended: false,
            image: Rounded.src,
          },
          {
            id: 1,
            title: 'Website Design',
            plan: 'Professional',
            description: 'A comprehensive package for growing businesses.',
            data: [
              '10-page custom website',
              'Responsive & mobile-first design',
              'Advanced SEO',
              '3 design revisions',
              'CMS integration (WordPress)',
            ],
            isRecomended: true,
            image: Rounded.src,
          },
          {
            id: 2,
            title: 'Website Design',
            plan: 'Enterprise',
            description:
              'A robust solution for enterprises with complex needs.',
            data: [
              'Unlimited pages',
              'Custom UI/UX design',
              'Full SEO strategy',
              'Unlimited revisions',
              'Headless CMS or custom CMS',
            ],
            isRecomended: false,
            image: Rounded.src,
          },
        ];
        return (
          <div>
            <h2 className='text-2xl font-semibold mb-2'>Cards</h2>
            <p className='text-xl text-gray-500 dark:text-white mb-2'>
              Showcase plans or packages in a visually appealing layout.
            </p>
            <div className='py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
              <Each
                of={arrayOfPlans}
                render={(item, index) => (
                  <div key={index}>
                    <Cards type='default'>
                      <div className='p-4 space-y-3'>
                        <h3 className='text-2xl font-bold'>{item.title}</h3>
                        <p className='text-gray-700 dark:text-white'>
                          {
                            'This is a brief description of the plan. Suitable for individuals or teams.'
                          }
                        </p>
                        <p className='text-2xl font-semibold text-blue-600'>
                          {'$19.99/month'}
                        </p>
                        <div className='flex gap-3 py-2'>
                          <Button>Learn More</Button>
                        </div>
                      </div>
                    </Cards>
                  </div>
                )}
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <GradientCard userName='Pavan Padaki' />
      <div className='flex h-screen'>
        <div className='w-64 bg-gray-100 dark:bg-gray-900 p-4 border-r border-gray-200 dark:border-gray-700'>
          <h2 className='text-2xl font-bold mb-2 dark:text-white'>
            Component List
          </h2>
          <ul className='space-y-2'>
            {COMPONENTS.map((comp) => (
              <li key={comp}>
                <button
                  onClick={() => handleComponentSwitch(comp)}
                  className={`w-full text-left font-medium px-2 py-1 rounded ${
                    active === comp
                      ? 'bg-blue-800 text-white '
                      : 'hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-white'
                  }`}
                >
                  {comp}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className='flex-1 p-6 overflow-y-auto bg-background text-black dark:text-white'>
          <h1 className='text-2xl font-semibold mb-2'>{active} Preview</h1>
          <div className='p-4 rounded border dark:border-gray-600  dark:bg-gray-700'>
            {renderComponent()}
          </div>
        </div>
        <div className='w-64 bg-gray-100 dark:bg-gray-900 p-4 border-r border-gray-200 dark:border-gray-700'>
          <h2 className='text-2xl font-bold mb-2 dark:text-white'>
            Theme Switch
          </h2>

          <div className='mt-6'>
            <ThemeSwitch
              theme={theme}
              handleThemeChange={() =>
                setTheme(theme === 'light' ? 'dark' : 'light')
              }
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Playground;
