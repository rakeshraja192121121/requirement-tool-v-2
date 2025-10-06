'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hook';
import {
  setCurrentProject,
  loadProjectData,
  syncProjectData,
  setLoading,
  addStakeholder,
  updateStakeholder,
  deleteStakeholder,
} from '@/features/project/projectSlice';

interface StakeholderEntry {
  _id?: string;
  role: string;
  name: string;
}

export default function Stakeholder() {
  const params = useParams();
  const projectId = params.id as string;
  const dispatch = useAppDispatch();
  
  const projectData = useAppSelector((state) => 
    state.project.projects[projectId] || { stakeholders: [] }
  );
  const isLoading = useAppSelector((state) => state.project.loading);

  const [entries, setEntries] = useState<StakeholderEntry[]>([{ role: '', name: '' }]);
  const [initialized, setInitialized] = useState(false);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Load data on every page visit
  useEffect(() => {
    if (!projectId) return;
    
    dispatch(setCurrentProject(projectId));
    
    // Always load from localStorage first
    const localData = localStorage.getItem(`stakeholders-${projectId}`);
    if (localData) {
      try {
        const stakeholders = JSON.parse(localData);
        const validStakeholders = stakeholders.filter((s: any) => s.role || s.name);
        if (validStakeholders.length > 0) {
          setEntries([...validStakeholders, { role: '', name: '' }]);
          dispatch(loadProjectData({ projectId, data: { stakeholders: validStakeholders } }));
          return;
        }
      } catch (error) {
        console.error('Error parsing localStorage:', error);
      }
    }
    
    // If no localStorage data, try database
    if (!initialized) {
      setInitialized(true);
      dispatch(setLoading(true));
      
      fetch(`/api/load/${projectId}`)
        .then(response => response.ok ? response.json() : null)
        .then(data => {
          if (data?.stakeholders) {
            dispatch(loadProjectData({ projectId, data }));
            localStorage.setItem(`stakeholders-${projectId}`, JSON.stringify(data.stakeholders));
          }
        })
        .catch(() => {})
        .finally(() => dispatch(setLoading(false)));
    }
  }, [projectId, dispatch, initialized]);

  // Sync localStorage to Redux periodically for save button
  useEffect(() => {
    const syncToRedux = () => {
      const localData = localStorage.getItem(`stakeholders-${projectId}`);
      if (localData) {
        try {
          const stakeholders = JSON.parse(localData);
          const validStakeholders = stakeholders.filter((s: any) => s.role || s.name);
          dispatch(syncProjectData({ projectId, data: { stakeholders: validStakeholders } }));
        } catch (error) {
          console.error('Error syncing localStorage to Redux:', error);
        }
      }
    };

    const interval = setInterval(syncToRedux, 1000);
    return () => clearInterval(interval);
  }, [projectId, dispatch]);



  const handleChange = (
    index: number,
    field: keyof StakeholderEntry,
    value: string
  ) => {
    const updated = [...entries];
    updated[index] = { ...updated[index], [field]: value };
    setEntries(updated);
    
    // Add empty row if typing in last row
    if (index === entries.length - 1 && (value.trim())) {
      setEntries([...updated, { role: '', name: '' }]);
    }
    
    handleSave(updated[index], index);
  };

  const handleSave = (row: StakeholderEntry, index: number) => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);

    saveTimeoutRef.current = setTimeout(() => {
      const hasContent = row.role.trim() || row.name.trim();

      if (hasContent && !row._id) {
        const newEntry = { ...row, _id: `temp-${Date.now()}` };
        dispatch(addStakeholder(newEntry));
      } else if (row._id && hasContent) {
        dispatch(updateStakeholder({ _id: row._id, data: row }));
      } else if (row._id && !hasContent) {
        dispatch(deleteStakeholder(row._id));
      }
      
      // Save current entries to localStorage immediately
      const validEntries = entries.filter(entry => entry.role.trim() || entry.name.trim());
      localStorage.setItem(`stakeholders-${projectId}`, JSON.stringify(validEntries));
    }, 300);
  };

  if (isLoading) {
    return (
      <div className='w-full p-4 flex items-center justify-center min-h-screen'>
        <div className='text-lg'>Loading project data...</div>
      </div>
    );
  }

  return (
    <div className='w-full p-4 font-display bg-background-light dark:bg-background-dark text-gray-800 dark:text-gray-200 min-h-screen'>
      <header className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 dark:text-white'>
          Stakeholders <span className='text-gray-500 cursor-pointer hover:text-gray-700' onClick={() => window.location.href = 'http://localhost:3000/PRD'}>/PRD</span>
        </h1>
      </header>

      <div className='bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-visible'>
        <div className='table-responsive'>
          <table className='w-full text-sm text-left'>
            <thead className='bg-gray-50 dark:bg-gray-800 text-xs uppercase text-gray-700 dark:text-gray-400'>
              <tr>
                <th className='px-2 py-3'>Role</th>
                <th className='px-2 py-3'>Name</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, index) => (
                <tr
                  key={entry._id || `entry-${index}`}
                  className='border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 even:bg-background-light dark:even:bg-background-dark'
                >
                  {(['role', 'name'] as (keyof StakeholderEntry)[]).map(
                    (field) => (
                      <td className='px-2 py-2' key={field}>
                        <input
                          type='text'
                          value={entry[field] || ''}
                          onChange={(e) =>
                            handleChange(index, field, e.target.value)
                          }
                          className='w-full bg-transparent outline-none dark:text-gray-200'
                          placeholder={field === 'role' ? 'Enter role' : 'Enter name'}
                        />
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}