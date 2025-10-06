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

export default function DocumentPreview() {
  const params = useParams();
  const projectId = params.id as string;
  const [data, setData] = useState<ProjectData>({
    description: { content: '' },
    quickLinks: [],
    stakeholders: [],
    versionHistory: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
  }, [projectId]);

  const exportPDF = () => {
    window.print();
  };

  const exportWord = () => {
    const content = document.getElementById('document-content')?.innerHTML || '';
    const blob = new Blob([`
      <html>
        <head><meta charset="utf-8"><title>Project Document</title></head>
        <body>${content}</body>
      </html>
    `], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `project-${projectId}.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-lg">Loading document...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">

      {/* Floating Toolbar */}
      <div className="fixed top-4 right-4 z-10 flex gap-2">
        <button
          onClick={exportPDF}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
        >
          Export PDF
        </button>
        <button
          onClick={exportWord}
          className="px-4 py-2 bg-green-600 text-white rounded-lg shadow-lg hover:bg-green-700 transition-colors"
        >
          Export Word
        </button>
        <button
          onClick={() => window.history.back()}
          className="px-4 py-2 bg-gray-600 text-white rounded-lg shadow-lg hover:bg-gray-700 transition-colors"
        >
          Close Preview
        </button>
      </div>

      {/* Document Container */}
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden">
        <div id="document-content" className="p-12" style={{ fontFamily: 'Georgia, serif', lineHeight: '1.5' }}>
          
          {/* Document Title */}
          <h1 className="text-4xl font-bold text-center mb-8 text-gray-900" style={{ fontFamily: 'Arial, sans-serif' }}>
            Project Document <span className='text-gray-500 cursor-pointer hover:text-gray-700' onClick={() => window.location.href = 'http://localhost:3000/PRD'}>/PRD</span>
          </h1>

          {/* Description Section */}
          {data.description?.content && (
            <div className="mb-8">
              <div 
                className="text-lg text-gray-800 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: data.description.content }}
              />
              <hr className="mt-6 border-gray-300" />
            </div>
          )}

          {/* Quick Links Section */}
          {data.quickLinks && data.quickLinks.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900" style={{ fontFamily: 'Arial, sans-serif' }}>
                Quick Links
              </h2>
              <ul className="list-disc ml-6 space-y-2">
                {data.quickLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 underline"
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
              <hr className="mt-6 border-gray-300" />
            </div>
          )}

          {/* Stakeholders Section */}
          {data.stakeholders && data.stakeholders.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900" style={{ fontFamily: 'Arial, sans-serif' }}>
                Stakeholders
              </h2>
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Name</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Role</th>
                  </tr>
                </thead>
                <tbody>
                  {data.stakeholders.map((stakeholder, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2">{stakeholder.name}</td>
                      <td className="border border-gray-300 px-4 py-2">{stakeholder.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <hr className="mt-6 border-gray-300" />
            </div>
          )}

          {/* Version History Section */}
          {data.versionHistory && data.versionHistory.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900" style={{ fontFamily: 'Arial, sans-serif' }}>
                Version History
              </h2>
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Date</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Update</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Owner</th>
                  </tr>
                </thead>
                <tbody>
                  {data.versionHistory.map((version, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2">{version.date}</td>
                      <td className="border border-gray-300 px-4 py-2">{version.update}</td>
                      <td className="border border-gray-300 px-4 py-2">{version.name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body { margin: 0; }
          .fixed { display: none !important; }
          .bg-gray-100 { background: white !important; }
          .shadow-xl { box-shadow: none !important; }
          .rounded-lg { border-radius: 0 !important; }
        }
      `}</style>
    </div>
  );
}