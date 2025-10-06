'use client';

import React, { useState, useRef, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { OverlaySpinner } from 'turbify-ui-elements';
import { Plus, X } from 'lucide-react';

interface NavItem {
  label: string;
  path: string;
}

interface CustomPage {
  label: string;
  slug: string;
}

export default function ProjectNav(): React.JSX.Element {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPopover, setShowPopover] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [newPageLabel, setNewPageLabel] = useState('');
  const [customPages, setCustomPages] = useState<CustomPage[]>([]);
  const popoverRef = useRef<HTMLDivElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);

  // Split current pathname => [ '', 'PRD', '68d7a7204c478e43d61a551f', 'versionHistory' ]
  // Base path will be /PRD/:id
  const pathParts = pathname?.split('/') || [];
  const basePath =
    pathParts.length >= 3 ? `/${pathParts[1]}/${pathParts[2]}` : '';

  const navItems: NavItem[] = [
    { label: 'VERSIONHISTORY', path: 'versionHistory' },
    { label: 'QUICKLINKS', path: 'quickLinks' },
    { label: 'INTRODUCTION', path: 'Introduction' },
    { label: 'DESCRIPTIONOFWORK', path: 'descriptionofwork' },
    { label: 'STAKEHOLDER', path: 'StakeHolder' },
    { label: 'ANALYTICS', path: 'Analytics' },
    { label: 'UIUXMOCKS', path: 'uiux-mocks' },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node) &&
        moreButtonRef.current &&
        !moreButtonRef.current.contains(event.target as Node)
      ) {
        setShowPopover(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavigation = (path: string) => {
    setIsLoading(true);
    router.push(`${basePath}/${path}`);
    setTimeout(() => setIsLoading(false), 500);
  };

  const createSlug = (label: string): string => {
    return label
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');
  };

  const handleAddPage = () => {
    if (newPageLabel.trim()) {
      const slug = createSlug(newPageLabel);
      const newPage: CustomPage = {
        label: newPageLabel.toUpperCase(),
        slug,
      };
      setCustomPages((prev) => [...prev, newPage]);
      setNewPageLabel('');
      setShowModal(false);
    }
  };

  const handleCustomPageClick = (slug: string) => {
    setShowPopover(false);
    handleNavigation(slug);
  };

  return (
    <div className='relative'>
      <nav
        className='flex gap-2 overflow-x-auto whitespace-nowrap'
        aria-label='Project navigation'
      >
        {navItems.map((item: NavItem) => {
          const targetPath = `${basePath}/${item.path}`;
          const isActive: boolean = pathname === targetPath;

          return (
            <button
              key={item.path}
              onClick={() => handleNavigation(item.path)}
              className={`px-3 py-2 text-xs font-medium transition-all duration-200 flex-shrink-0 ${
                isActive ? '' : 'text-gray-600'
              }`}
              style={
                isActive
                  ? {
                      backgroundColor: 'transparent',
                      color: '#2563eb',
                      border: 'none',
                      boxShadow: 'none',
                    }
                  : {}
              }
              aria-current={isActive ? 'page' : undefined}
              type='button'
            >
              {item.label}
            </button>
          );
        })}

        <button
          ref={moreButtonRef}
          onClick={() => setShowPopover(!showPopover)}
          className='px-3 py-2 text-xs font-medium transition-all duration-200 flex-shrink-0 text-gray-600 hover:text-blue-600'
          type='button'
        >
          MORE
        </button>
      </nav>

      {showPopover && (
        <div
          ref={popoverRef}
          className='absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-2 min-w-48 z-[9999]'
        >
          <button
            onClick={() => setShowModal(true)}
            className='flex items-center gap-2 w-full p-2 text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors'
          >
            <Plus size={16} />
            Add New Page
          </button>

          {customPages.map((page) => {
            const isActive = pathname === `${basePath}/${page.slug}`;
            return (
              <button
                key={page.slug}
                onClick={() => handleCustomPageClick(page.slug)}
                className={`block w-full text-left p-2 text-sm rounded transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {page.label}
              </button>
            );
          })}
        </div>
      )}

      {showModal && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
          <div className='bg-white rounded-lg p-6 w-[500px] max-w-[90vw] mx-4 shadow-xl'>
            <div className='flex justify-between items-center mb-4'>
              <h3 className='text-lg font-semibold'>Add New Page</h3>
              <button
                onClick={() => setShowModal(false)}
                className='p-1 hover:bg-gray-100 rounded'
              >
                <X size={20} />
              </button>
            </div>

            <div className='mb-4'>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Page Label
              </label>
              <input
                type='text'
                value={newPageLabel}
                onChange={(e) => setNewPageLabel(e.target.value)}
                placeholder='Enter page name'
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                onKeyPress={(e) => e.key === 'Enter' && handleAddPage()}
              />
            </div>

            <div className='flex flex-wrap gap-2 justify-end min-h-[40px]'>
              <button
                onClick={() => setShowModal(false)}
                className='px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded border'
              >
                Cancel
              </button>
              <button
                onClick={handleAddPage}
                disabled={!newPageLabel.trim()}
                style={{
                  padding: '8px 16px',
                  fontSize: '14px',
                  borderRadius: '4px',
                  backgroundColor: !newPageLabel.trim() ? '#9CA3AF' : '#2563EB',
                  color: '#FFFFFF',
                  border: 'none',
                  cursor: !newPageLabel.trim() ? 'not-allowed' : 'pointer'
                }}
              >
                Add Page
              </button>
            </div>
          </div>
        </div>
      )}

      <OverlaySpinner show={isLoading} label='Navigating...' />
    </div>
  );
}
