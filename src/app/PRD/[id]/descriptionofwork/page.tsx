'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hook';
import {
  setCurrentProject,
  setDescription,
  loadProjectData,
} from '@/features/project/projectSlice';

export default function DescriptionOfWork() {
  const params = useParams();
  const projectId = params.id as string;
  const dispatch = useAppDispatch();
  
  const [content, setContent] = useState('');
  const [isEditMode, setIsEditMode] = useState(true);
  const [activeFormats, setActiveFormats] = useState({
    bold: false,
    italic: false,
    underline: false
  });
  const [showTablePopover, setShowTablePopover] = useState(false);
  const [tableRows, setTableRows] = useState('2');
  const [tableCols, setTableCols] = useState('2');
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const editorRef = useRef<HTMLDivElement>(null);

  const currentProject = useAppSelector((state) => 
    state.project.projects[projectId] || { description: { content: '' } }
  );

  useEffect(() => {
    if (projectId) {
      dispatch(setCurrentProject(projectId));
      
      const loadFromDatabase = async () => {
        try {
          console.log('📡 Fetching data for project:', projectId);
          const response = await fetch(`/api/load/${projectId}`);
          if (response.ok) {
            const data = await response.json();
            console.log('📦 Raw API response:', data);
            
            const dbContent = data.description?.content || data.descriptionOfWork || data.workDescription || data.desc || '';
            console.log('📝 Extracted content:', dbContent);
            console.log('📝 Content length:', dbContent.length);
            console.log('📝 Content type:', typeof dbContent);
            
            // Save to localStorage immediately
            localStorage.setItem(`description-${projectId}`, JSON.stringify({ content: dbContent }));
            console.log('💾 Saved to localStorage:', dbContent);
            
            // Update Redux
            dispatch(loadProjectData({ projectId, data: { ...data, description: { content: dbContent } } }));
            console.log('🏪 Updated Redux with content:', dbContent);
            
            // Update local state and editor
            setContent(dbContent);
            if (editorRef.current) {
              editorRef.current.innerHTML = dbContent;
              console.log('✏️ Updated editor with content:', dbContent);
            }
          } else {
            console.error('❌ API response not ok:', response.status);
          }
        } catch (error) {
          console.error('❌ Failed to load from database:', error);
          // Fallback to localStorage
          const saved = localStorage.getItem(`description-${projectId}`);
          if (saved) {
            const data = JSON.parse(saved);
            const savedContent = data.content || '';
            console.log('💾 Using localStorage fallback:', savedContent);
            setContent(savedContent);
            if (editorRef.current) {
              editorRef.current.innerHTML = savedContent;
            }
          }
        }
      };
      
      loadFromDatabase();
    }
  }, [projectId, dispatch]);

  const handleContentChange = () => {
    if (!editorRef.current) return;
    
    const newContent = editorRef.current.innerHTML;
    setContent(newContent);
    
    // Save to localStorage only
    localStorage.setItem(`description-${projectId}`, JSON.stringify({ content: newContent }));
  };

  const saveToDatabase = async (content) => {
    try {
      const response = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          _id: projectId,
          description: { content }
        })
      });
      
      if (response.ok) {
        console.log('✅ Content saved to database');
      }
    } catch (error) {
      console.error('❌ Failed to save to database:', error);
    }
  };

  // Auto-save to Redux every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (editorRef.current) {
        const currentContent = editorRef.current.innerHTML;
        if (currentContent !== content) {
          const description = { content: currentContent };
          dispatch(setDescription(description));
          localStorage.setItem(`description-${projectId}`, JSON.stringify(description));
          console.log('✅ Description saved to Redux (10s auto-save)');
        }
      }
    }, 10000); // 10 seconds

    return () => clearInterval(interval);
  }, [content, projectId, dispatch]);

  const formatText = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    updateActiveFormats();
    handleContentChange();
  };

  const insertList = (type: 'ul' | 'ol') => {
    if (!editorRef.current) return;
    
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;
    
    const range = selection.getRangeAt(0);
    const listElement = document.createElement(type);
    const listItem = document.createElement('li');
    
    // If there's selected text, use it as the first list item
    if (!selection.isCollapsed) {
      listItem.appendChild(range.extractContents());
    } else {
      listItem.innerHTML = '&nbsp;'; // Empty list item with non-breaking space
    }
    
    listElement.appendChild(listItem);
    range.insertNode(listElement);
    
    // Position cursor inside the list item
    range.setStart(listItem, 0);
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);
    
    editorRef.current.focus();
    handleContentChange();
  };

  const insertTable = (rows: number, cols: number) => {
    if (!editorRef.current) return;
    
    const table = document.createElement('table');
    table.style.borderCollapse = 'collapse';
    table.style.width = '100%';
    table.style.margin = '10px 0';
    table.style.border = '1px solid #ccc';
    
    for (let i = 0; i < rows; i++) {
      const row = document.createElement('tr');
      for (let j = 0; j < cols; j++) {
        const cell = document.createElement(i === 0 ? 'th' : 'td');
        cell.style.border = '1px solid #ccc';
        cell.style.padding = '8px';
        cell.style.minWidth = '100px';
        cell.contentEditable = 'true';
        cell.innerHTML = i === 0 ? `Header ${j + 1}` : 'Cell';
        if (i === 0) {
          cell.style.backgroundColor = '#f5f5f5';
          cell.style.fontWeight = 'bold';
        }
        row.appendChild(cell);
      }
      table.appendChild(row);
    }
    
    // Insert at cursor position or at the end
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      range.insertNode(table);
      range.setStartAfter(table);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
    } else {
      editorRef.current.appendChild(table);
    }
    
    editorRef.current.focus();
    handleContentChange();
    setShowTablePopover(false);
  };

  const updateActiveFormats = () => {
    setActiveFormats({
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline')
    });
  };

  const handleSelectionChange = () => {
    updateActiveFormats();
  };

  const changeFontSize = (size: string) => {
    document.execCommand('fontSize', false, size);
    editorRef.current?.focus();
    handleContentChange();
  };

  const changeFontFamily = (font: string) => {
    document.execCommand('fontName', false, font);
    editorRef.current?.focus();
    handleContentChange();
  };

  const changeTextColor = (color: string) => {
    document.execCommand('foreColor', false, color);
    editorRef.current?.focus();
    handleContentChange();
  };

  return (
    <div className="w-full p-4 font-display bg-background-light dark:bg-background-dark text-gray-800 dark:text-gray-200 min-h-screen">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Description of Work <span className='text-gray-500 cursor-pointer hover:text-gray-700' onClick={() => window.location.href = 'http://localhost:3000/PRD'}>/PRD</span>
        </h1>
      </header>

      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md">
        <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold">Work Description</h2>
          <div className="flex items-center space-x-3">
            <span className={`text-sm font-medium ${
              !isEditMode ? 'text-blue-600 font-bold' : 'text-gray-500'
            }`}>👁️ View</span>
            <div 
              onClick={() => setIsEditMode(!isEditMode)}
              className={`relative w-16 h-8 rounded-full cursor-pointer transition-colors duration-300 ${
                isEditMode ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            >
              <div 
                className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 flex items-center justify-center ${
                  isEditMode ? 'left-9' : 'left-1'
                }`}
                style={{
                  transform: isEditMode ? 'translateX(0)' : 'translateX(0)'
                }}
              >
                {isEditMode ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-blue-600">
                    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-gray-600">
                    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                  </svg>
                )}
              </div>
            </div>
            <span className={`text-sm font-medium ${
              isEditMode ? 'text-blue-600 font-bold' : 'text-gray-500'
            }`}>✏️ Edit</span>
          </div>
        </div>

        {/* Toolbar */}
        {isEditMode && (
          <div className="p-3 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
            <div className="flex flex-wrap items-center gap-2">
              {/* Font Family */}
              <select 
                onChange={(e) => changeFontFamily(e.target.value)}
                className="px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-700"
              >
                <option value="Arial">Arial</option>
                <option value="Times New Roman">Times New Roman</option>
                <option value="Helvetica">Helvetica</option>
                <option value="Georgia">Georgia</option>
                <option value="Verdana">Verdana</option>
              </select>

              {/* Font Size */}
              <select 
                defaultValue="3"
                onChange={(e) => changeFontSize(e.target.value)}
                className="px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-700"
              >
                <option value="1">8pt</option>
                <option value="2">10pt</option>
                <option value="3">12pt</option>
                <option value="4">14pt</option>
                <option value="5">18pt</option>
                <option value="6">24pt</option>
                <option value="7">36pt</option>
              </select>

              <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>

              {/* Text Formatting */}
              <button 
                onClick={() => formatText('bold')} 
                className={`p-2 rounded transition-colors ${
                  activeFormats.bold 
                    ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400' 
                    : 'hover:bg-gray-200 dark:hover:bg-gray-600'
                }`} 
                title="Bold"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42zM10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3v-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5z"/>
                </svg>
              </button>

              <button 
                onClick={() => formatText('italic')} 
                className={`p-2 rounded transition-colors ${
                  activeFormats.italic 
                    ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400' 
                    : 'hover:bg-gray-200 dark:hover:bg-gray-600'
                }`} 
                title="Italic"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M10 4v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V4z"/>
                </svg>
              </button>

              <button 
                onClick={() => formatText('underline')} 
                className={`p-2 rounded transition-colors ${
                  activeFormats.underline 
                    ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400' 
                    : 'hover:bg-gray-200 dark:hover:bg-gray-600'
                }`} 
                title="Underline"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 17c3.31 0 6-2.69 6-6V3h-2.5v8c0 1.93-1.57 3.5-3.5 3.5S8.5 12.93 8.5 11V3H6v8c0 3.31 2.69 6 6 6zm-7 2v2h14v-2H5z"/>
                </svg>
              </button>

              <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>

              {/* Text Color */}
              <input 
                type="color" 
                onChange={(e) => changeTextColor(e.target.value)}
                className="w-8 h-8 border border-gray-300 dark:border-gray-600 rounded cursor-pointer"
                title="Text Color"
              />

              <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>

              {/* Lists */}
              <button onClick={() => insertList('ul')} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600" title="Bullet List">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm0-6c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6 4.83 4.5 4 4.5zm0 12c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zM7 19h14v-2H7v2zm0-6h14v-2H7v2zm0-8v2h14V5H7z"/>
                </svg>
              </button>

              <button onClick={() => insertList('ol')} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600" title="Numbered List">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2 17h2v.5H3v1h1v.5H2v1h3v-4H2v1zm1-9h1V4H2v1h1v3zm-1 3h1.8L2 13.1v.9h3v-1H3.2L5 10.9V10H2v1zm5-6v2h14V5H7zm0 14h14v-2H7v2zm0-6h14v-2H7v2z"/>
                </svg>
              </button>

              {/* Table Button with Popover */}
              <div className="relative inline-block">
                <button 
                  onClick={() => setShowTablePopover(!showTablePopover)} 
                  className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600" 
                  title="Insert Table"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <line x1="9" y1="3" x2="9" y2="21"/>
                    <line x1="15" y1="3" x2="15" y2="21"/>
                    <line x1="3" y1="9" x2="21" y2="9"/>
                    <line x1="3" y1="15" x2="21" y2="15"/>
                  </svg>
                </button>
                
                {showTablePopover && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowTablePopover(false)}></div>
                    <div className="absolute top-full left-0 mt-1 w-48 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-xl p-3 z-50">
                      <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Insert Table</div>
                      <div className="space-y-2 mb-3">
                        <div className="flex items-center gap-2">
                          <label className="text-xs text-gray-600 dark:text-gray-400 w-12">Rows:</label>
                          <input 
                            type="number" 
                            min="1" 
                            max="10" 
                            value={tableRows}
                            onChange={(e) => setTableRows(e.target.value)}
                            className="flex-1 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-700 text-center"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <label className="text-xs text-gray-600 dark:text-gray-400 w-12">Cols:</label>
                          <input 
                            type="number" 
                            min="1" 
                            max="10" 
                            value={tableCols}
                            onChange={(e) => setTableCols(e.target.value)}
                            className="flex-1 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-700 text-center"
                          />
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button 
                          onClick={() => insertTable(parseInt(tableRows), parseInt(tableCols))}
                          style={{ backgroundColor: '#2563eb', color: 'white', padding: '4px 12px', borderRadius: '4px', fontSize: '12px', fontWeight: '500', border: 'none', cursor: 'pointer' }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#1d4ed8'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#2563eb'}
                        >
                          Insert
                        </button>
                        <button 
                          onClick={() => setShowTablePopover(false)}
                          style={{ backgroundColor: '#d1d5db', color: '#374151', padding: '4px 12px', borderRadius: '4px', fontSize: '12px', border: 'none', cursor: 'pointer' }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#9ca3af'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#d1d5db'}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

            </div>
          </div>
        )}

        {/* Editor */}
        <div className="p-6">
          <div 
            ref={editorRef}
            className="editor-content w-full min-h-[400px] p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
            contentEditable={isEditMode}
            onInput={handleContentChange}
            onMouseUp={handleSelectionChange}
            onKeyUp={handleSelectionChange}
            data-placeholder="Start typing your work description..."
            style={{ 
              outline: 'none',
              minHeight: '400px',
              direction: 'ltr'
            }}
          />
          <style dangerouslySetInnerHTML={{
            __html: `
              .editor-content ul {
                list-style-type: disc !important;
                margin-left: 20px !important;
                padding-left: 20px !important;
              }
              .editor-content ol {
                list-style-type: decimal !important;
                margin-left: 20px !important;
                padding-left: 20px !important;
              }
              .editor-content li {
                display: list-item !important;
                margin: 4px 0 !important;
              }
            `
          }} />
          
          <div className="flex justify-between items-center mt-2">
            <p className="text-xs text-gray-500">
              Changes saved locally
            </p>
            <button 
              onClick={() => saveToDatabase(content)}
              className="px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700"
            >
              Save to Database
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}