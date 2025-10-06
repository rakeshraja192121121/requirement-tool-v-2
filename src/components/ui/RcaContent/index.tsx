'use client';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Button } from 'turbify-ui-elements';
import { useParams } from 'next/navigation';

const sections = [
  'What happened',
  'Impact',
  'Timeline',
  'Root Cause',
  'Next Steps',
  'Attendees',
];

const sectionToField: Record<string, string> = {
  'What happened': 'whatHappened',
  Impact: 'impact',
  Timeline: 'timeline',
  'Root Cause': 'rootCause',
  'Next Steps': 'nextSteps',
  Attendees: 'attendees',
};

export default function RcaToggleEdit() {
  const params = useParams();
  const cardID = params?.id;
  const [editMode, setEditMode] = useState(false);
  const [content, setContent] = useState<Record<string, string>>(() =>
    sections.reduce((acc, section) => ({ ...acc, [section]: '' }), {} as Record<string, string>)
  );
  const [loading, setLoading] = useState(false);
  const editorRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const loadData = useCallback(async () => {
    if (!cardID) return;
    try {
      setLoading(true);
      const response = await fetch(`/api/rcaConetent?cardID=${cardID}`);
      if (response.ok) {
        const data = await response.json();

        if (data && Object.keys(data).length > 0) {
          const newContent: Record<string, string> = {};
          sections.forEach((section) => {
            const field = sectionToField[section];
            newContent[section] = data[field] || '';
          });
          setContent(newContent);
        }
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  }, [cardID]);

  const saveData = useCallback(async () => {
    if (!cardID) return;
    try {
      const saveContent: Record<string, string> = {};
      sections.forEach((section) => {
        const field = sectionToField[section];
        saveContent[field] = content[section] || '';
      });

      await fetch('/api/rcaConetent', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cardID, ...saveContent }),
      });
    } catch (error) {
      console.error('Error saving data:', error);
    }
  }, [cardID, content]);

  useEffect(() => {
    loadData();
  }, [cardID, loadData]);

  useEffect(() => {
    if (!cardID) return;
    const timer = setTimeout(() => {
      if (Object.values(content).some((val) => val)) {
        saveData();
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [content, cardID, saveData]);

  const handleToggle = () => {
    setEditMode(!editMode);
  };

  const formatText = (section: string, command: string) => {
    const editor = editorRefs.current[section];
    if (!editor) return;

    editor.focus();
    
    if (command === 'createLink') {
      const url = prompt('Enter link URL:');
      if (url) {
        try {
          document.execCommand(command, false, url);
        } catch {
          const selection = window.getSelection();
          if (selection && selection.rangeCount > 0) {
            const range = selection.getRangeAt(0);
            const link = document.createElement('a');
            link.href = url;
            link.textContent = selection.toString() || url;
            range.deleteContents();
            range.insertNode(link);
          }
        }
      }
    } else if (command === 'insertUnorderedList') {
      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        const ul = document.createElement('ul');
        ul.style.listStyleType = 'disc';
        ul.style.marginLeft = '20px';
        ul.style.paddingLeft = '20px';
        
        const li = document.createElement('li');
        li.innerHTML = '&nbsp;'; // Empty space for cursor
        ul.appendChild(li);
        
        range.deleteContents();
        range.insertNode(ul);
        
        // Place cursor inside the list item
        const newRange = document.createRange();
        newRange.setStart(li, 0);
        newRange.collapse(true);
        selection.removeAllRanges();
        selection.addRange(newRange);
      }
    } else if (command === 'insertOrderedList') {
      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        const ol = document.createElement('ol');
        ol.style.listStyleType = 'decimal';
        ol.style.marginLeft = '20px';
        ol.style.paddingLeft = '20px';
        
        const li = document.createElement('li');
        li.innerHTML = '&nbsp;'; // Empty space for cursor
        ol.appendChild(li);
        
        range.deleteContents();
        range.insertNode(ol);
        
        // Place cursor inside the list item
        const newRange = document.createRange();
        newRange.setStart(li, 0);
        newRange.collapse(true);
        selection.removeAllRanges();
        selection.addRange(newRange);
      }
    } else {
      try {
        document.execCommand(command, false, undefined);
      } catch {
        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);
          const selectedText = selection.toString();
          
          if (selectedText) {
            let element;
            switch (command) {
              case 'bold':
                element = document.createElement('strong');
                break;
              case 'italic':
                element = document.createElement('em');
                break;
              case 'underline':
                element = document.createElement('u');
                break;
              default:
                return;
            }
            
            element.textContent = selectedText;
            range.deleteContents();
            range.insertNode(element);
          }
        }
      }
    }
    
    handleContentChange(section, editor.innerHTML);
  };

  const handleContentChange = (section: string, value: string) => {
    setContent((prev) => ({ ...prev, [section]: value }));
  };

  return (
    <div>
      <div className='sticky top-0 z-10 flex justify-between items-center border-b bg-white px-4 py-3 mb-1.5 -mt-12'>
        <h1 className='text-lg font-bold'>Root Cause Analysis</h1>
        <div className='flex gap-2'>
          {loading && <span className='text-sm text-gray-500'>Loading...</span>}
          <Button className='px-3 py-1 text-sm' onClick={handleToggle}>
            {editMode ? 'Disable Edit Mode' : 'Enable Edit Mode'}
          </Button>
        </div>
      </div>

      <div className='max-w-4xl mx-auto space-y-6'>
        {sections.map((section) => (
          <div
            key={section}
            data-section={section}
            className='bg-white rounded-lg p-5 shadow-md flex flex-col gap-3'
          >
            <h2 className='text-lg font-semibold'>{section}</h2>

            {editMode && (
              <div className='flex gap-1'>
                <button
                  onClick={() => formatText(section, 'bold')}
                  className='px-2 py-0.5 text-xs rounded bg-gray-200 hover:bg-gray-300 font-bold'
                  type='button'
                >
                  B
                </button>
                <button
                  onClick={() => formatText(section, 'italic')}
                  className='px-2 py-0.5 text-xs rounded bg-gray-200 hover:bg-gray-300 italic font-bold'
                  type='button'
                >
                  I
                </button>
                <button
                  onClick={() => formatText(section, 'underline')}
                  className='px-2 py-0.5 text-xs rounded bg-gray-200 hover:bg-gray-300 underline font-bold'
                  type='button'
                >
                  U
                </button>
                <button
                  onClick={() => formatText(section, 'insertUnorderedList')}
                  className='px-2 py-0.5 text-xs rounded bg-gray-200 hover:bg-gray-300 font-bold'
                  type='button'
                >
                  UL
                </button>
                <button
                  onClick={() => formatText(section, 'insertOrderedList')}
                  className='px-2 py-0.5 text-xs rounded bg-gray-200 hover:bg-gray-300 font-bold'
                  type='button'
                >
                  OL
                </button>
                <button
                  onClick={() => formatText(section, 'createLink')}
                  className='px-2 py-0.5 text-xs rounded bg-gray-200 hover:bg-gray-300 font-bold'
                  type='button'
                >
                  🔗
                </button>
              </div>
            )}

            {editMode ? (
              <div
                key={`${section}-edit`}
                ref={(el) => {
                  if (el && editorRefs.current[section] !== el) {
                    editorRefs.current[section] = el;
                    el.innerHTML = content[section] || '';
                  }
                }}
                className='min-h-[100px] border border-gray-300 rounded p-3 text-[15px] outline-none'
                style={{
                  listStylePosition: 'inside'
                }}
                contentEditable
                suppressContentEditableWarning
                onInput={(e: React.FormEvent<HTMLDivElement>) =>
                  handleContentChange(section, e.currentTarget.innerHTML)
                }
                spellCheck={false}
              />
            ) : (
              <div
                className='min-h-[80px] border border-gray-300 rounded p-3 bg-white text-[15px]'
                style={{
                  listStylePosition: 'inside'
                }}
                dangerouslySetInnerHTML={{
                  __html:
                    typeof window !== 'undefined' && content[section]
                      ? content[section]
                      : content[section] || `No details provided.`,
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}