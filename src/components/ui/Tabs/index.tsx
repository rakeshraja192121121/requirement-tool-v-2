'use client';
import React from 'react';
import { usePathname } from 'next/navigation';

interface Tab {
  label: string;
  path: string;
}

export default function Tabs(): React.JSX.Element {
  const pathname = usePathname();

  const tabs: Tab[] = [
    { label: 'PROJECTS', path: '/project' },
    { label: 'PRD', path: '/PRD' },
    { label: 'RETROSPECTION', path: '/sprint-retro-board' },
    { label: 'RCA', path: '/RCA' },
    { label: 'RUNBOOK', path: '/RUNBOOK' },
  ];

  return (
    <nav className='flex gap-3'>
      {tabs.map((tab: Tab) => {
        const isActive: boolean = pathname?.startsWith(tab.path) ?? false;
        return (
          <button
            key={tab.path}
            onClick={(): void => {
              // Use window.location for faster navigation
              window.location.href = tab.path;
            }}
            className={`px-4 py-2 text-base font-medium transition-all duration-200 ${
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
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
