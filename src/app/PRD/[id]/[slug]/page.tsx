'use client';

import { useParams } from 'next/navigation';

export default function DynamicPage() {
  const params = useParams();
  const { id, slug } = params;

  // Convert slug back to readable title
  const pageTitle = typeof slug === 'string' 
    ? slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
    : 'Custom Page';

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          {pageTitle}
        </h1>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {pageTitle}
            </h3>
            <p className="text-gray-500 mb-4">
              This is a custom page for project ID: {id}
            </p>
            <p className="text-sm text-gray-400">
              Start building your content here...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}