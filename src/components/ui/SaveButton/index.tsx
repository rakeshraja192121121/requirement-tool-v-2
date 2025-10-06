'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { useAppSelector, useAppDispatch } from '../../../store/hook';
import { setSaving, markClean } from '../../../features/project/projectSlice';
import { toast } from 'turbify-ui-elements';

export default function SaveButton(): React.JSX.Element {
  const params = useParams();
  const projectId = params.id as string;
  const dispatch = useAppDispatch();
  
  const { projects, saving } = useAppSelector((state) => state.project);
  const currentProject = projects[projectId] || {
    versionHistory: [],
    stakeholders: [],
    quickLinks: [],
    description: { content: '' }
  };

  const handleSave = async (): Promise<void> => {
    if (!projectId) {
      toast.error('No project ID found');
      return;
    }

    dispatch(setSaving(true));

    try {
      // Collect data from localStorage for all sections
      const getLocalStorageData = (key: string, fallback: any[] = []) => {
        try {
          const data = localStorage.getItem(`${key}-${projectId}`);
          return data ? JSON.parse(data) : fallback;
        } catch {
          return fallback;
        }
      };

      // Get all section data
      const versionHistory = getLocalStorageData('versionHistory', currentProject.versionHistory || []);
      const stakeholders = getLocalStorageData('stakeholders', currentProject.stakeholders || []);
      const quickLinks = getLocalStorageData('quickLinks', currentProject.quickLinks || []);
      const description = getLocalStorageData('description', currentProject.description || { content: '' });

      const saveData = {
        projectId: projectId,
        title: `PRD-${projectId}`,
        author: 'System User',
        versionHistory: versionHistory.filter((v: any) => v.date || v.name || v.update),
        stakeholders: stakeholders.filter((s: any) => s.role || s.name),
        quickLinks: quickLinks.filter((q: any) => q.title || q.url),
        description
      };

      console.log('🚀 SaveButton: Sending data:', saveData);

      const response = await fetch('/api/save', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(saveData),
      });

      const result = await response.json();
      console.log('📨 SaveButton: API response:', result);

      if (response.ok && result.success) {
        dispatch(markClean());
        toast.success(`Project saved! ID: ${result.id}`);
      } else {
        throw new Error(result.error || 'Save failed');
      }

    } catch (error) {
      console.error('❌ SaveButton error:', error);
      toast.error(`Save failed: ${error.message}`);
    } finally {
      dispatch(setSaving(false));
    }
  };

  return (
    <button
      onClick={handleSave}
      disabled={saving}
      className='p-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50'
      title={saving ? 'Saving...' : 'Save Project'}
    >
      <img
        src={`https://img.icons8.com/?size=100&id=ntzOTcUNLZTF&format=png&color=${
          !saving ? '2563eb' : '000000'
        }`}
        alt='Save'
        className='w-6 h-6'
      />
    </button>
  );
}