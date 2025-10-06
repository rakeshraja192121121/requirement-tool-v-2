'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

interface QuickLink {
  title: string;
  url: string;
}

interface Stakeholder {
  name: string;
  role: string;
}

interface VersionHistory {
  date: string;
  update: string;
  name: string;
}

interface ProjectData {
  description: { content: string };
  quickLinks: QuickLink[];
  stakeholders: Stakeholder[];
  versionHistory: VersionHistory[];
  title?: string;
}

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PreviewModal({ isOpen, onClose }: PreviewModalProps) {
  const params = useParams();
  const projectId = params.id as string;
  const [data, setData] = useState<ProjectData>({
    quickLinks: [],
    stakeholders: [],
    versionHistory: [],
    description: { content: '' },
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      const fetchData = async () => {
        try {
          const response = await fetch(`/api/load/${projectId}`);
          if (response.ok) {
            const projectData = await response.json();
            setData(projectData);
          }
        } catch (error) {
          console.error('Failed to load data:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }
  }, [projectId, isOpen]);

  const exportPDF = () => {
    const printContent = document.getElementById('modal-document-content');
    if (printContent) {
      const printWindow = window.open('', '_blank');
      printWindow?.document.write(`
        <html>
          <head>
            <title>Project Document</title>
            <style>
              body { font-family: Georgia, serif; line-height: 1.5; margin: 20px; }
              h1, h2 { font-family: Arial, sans-serif; }
              table { border-collapse: collapse; width: 100%; margin: 10px 0; }
              th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
              th { background-color: #f5f5f5; }
            </style>
          </head>
          <body>${printContent.innerHTML}</body>
        </html>
      `);
      printWindow?.document.close();
      printWindow?.print();
    }
  };

  const exportWord = () => {
    const content =
      document.getElementById('modal-document-content')?.innerHTML || '';
    const blob = new Blob(
      [
        `
      <html>
        <head><meta charset="utf-8"><title>Project Document</title></head>
        <body>${content}</body>
      </html>
    `,
      ],
      { type: 'application/msword' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `project-${projectId}.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  console.log('PreviewModal render - isOpen:', isOpen);

  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50'>
      <div className='bg-white rounded-lg shadow-xl w-full max-w-6xl h-5/6 flex flex-col'>
        {/* Modal Header */}
        <div className='flex justify-between items-center p-4 border-b'>
          <h2 className='text-xl font-semibold'>Document Preview</h2>
          <div className='flex gap-2'>
            <button
              onClick={exportPDF}
              className='px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm'
            >
              Export PDF
            </button>
            <button
              onClick={exportWord}
              className='px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-sm'
            >
              Export Word
            </button>
            <button onClick={onClose} className='p-2 hover:bg-gray-100 rounded'>
              <svg
                width='20'
                height='20'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
              >
                <line x1='18' y1='6' x2='6' y2='18'></line>
                <line x1='6' y1='6' x2='18' y2='18'></line>
              </svg>
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className='flex-1 overflow-auto p-6 bg-gray-50'>
          {loading ? (
            <div className='flex items-center justify-center h-full'>
              <div className='text-lg'>Loading document...</div>
            </div>
          ) : (
            <div className='bg-white shadow-lg rounded-lg p-8 max-w-4xl mx-auto'>
              <div
                id='modal-document-content'
                style={{ fontFamily: 'Georgia, serif', lineHeight: '1.5' }}
              >
                {/* Document Title */}
                <h1
                  className='text-3xl font-bold text-center mb-6 text-gray-900'
                  style={{ fontFamily: 'Arial, sans-serif' }}
                >
                  Project Document
                </h1>
                {/* Version History Section */}
                {data.versionHistory && data.versionHistory.length > 0 && (
                  <div className='mb-6'>
                    <h2
                      className='text-xl font-bold mb-3 text-gray-900'
                      style={{ fontFamily: 'Arial, sans-serif' }}
                    >
                      Version History
                    </h2>
                    <table className='w-full border-collapse border border-gray-300 text-sm'>
                      <thead>
                        <tr className='bg-gray-50'>
                          <th className='border border-gray-300 px-3 py-2 text-left font-semibold'>
                            Date
                          </th>
                          <th className='border border-gray-300 px-3 py-2 text-left font-semibold'>
                            Update
                          </th>
                          <th className='border border-gray-300 px-3 py-2 text-left font-semibold'>
                            Owner
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.versionHistory.map((version, index) => (
                          <tr key={index} className='hover:bg-gray-50'>
                            <td className='border border-gray-300 px-3 py-2'>
                              {version.date}
                            </td>
                            <td className='border border-gray-300 px-3 py-2'>
                              {version.update}
                            </td>
                            <td className='border border-gray-300 px-3 py-2'>
                              {version.name}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Quick Links Section */}
                {data.quickLinks && data.quickLinks.length > 0 && (
                  <div className='mb-6'>
                    <h2
                      className='text-xl font-bold mb-3 text-gray-900'
                      style={{ fontFamily: 'Arial, sans-serif' }}
                    >
                      Quick Links
                    </h2>
                    <ul className='list-disc ml-5 space-y-1'>
                      {data.quickLinks.map((link, index) => (
                        <li key={index}>
                          <a
                            href={link.url}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='text-blue-600 hover:text-blue-800 underline'
                          >
                            {link.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                    <hr className='mt-4 border-gray-300' />
                  </div>
                )}

                {/* Description Section */}
                {data.description?.content && (
                  <div className='mb-6'>
                    <h2
                      className='text-xl font-bold mb-3 text-gray-900'
                      style={{ fontFamily: 'Arial, sans-serif' }}
                    >
                      Work Description
                    </h2>
                    <div
                      className='text-base text-gray-800 leading-relaxed'
                      dangerouslySetInnerHTML={{
                        __html: data.description.content,
                      }}
                    />
                    <hr className='mt-4 border-gray-300' />
                  </div>
                )}

                {/* Stakeholders Section */}
                {data.stakeholders && data.stakeholders.length > 0 && (
                  <div className='mb-6'>
                    <h2
                      className='text-xl font-bold mb-3 text-gray-900'
                      style={{ fontFamily: 'Arial, sans-serif' }}
                    >
                      Stakeholders
                    </h2>
                    <table className='w-full border-collapse border border-gray-300 text-sm'>
                      <thead>
                        <tr className='bg-gray-50'>
                          <th className='border border-gray-300 px-3 py-2 text-left font-semibold'>
                            Name
                          </th>
                          <th className='border border-gray-300 px-3 py-2 text-left font-semibold'>
                            Role
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.stakeholders.map((stakeholder, index) => (
                          <tr key={index} className='hover:bg-gray-50'>
                            <td className='border border-gray-300 px-3 py-2'>
                              {stakeholder.name}
                            </td>
                            <td className='border border-gray-300 px-3 py-2'>
                              {stakeholder.role}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <hr className='mt-4 border-gray-300' />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
