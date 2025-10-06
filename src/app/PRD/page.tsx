'use client';

import { useRouter } from 'next/navigation';
import React, { useState, useEffect, useRef } from 'react';
import { Edit } from 'lucide-react';
import { OverlaySpinner } from 'turbify-ui-elements';

export default function PRDDashboard() {
  type Card = {
    id: string;
    title: string;
    status: string;
    createdAt: string;
    author?: string;
  };

  const router = useRouter();
  const [cards, setCards] = useState<Card[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Loading...');

  // Modals
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const createRef = useRef<HTMLDivElement>(null);
  const editRef = useRef<HTMLDivElement>(null);

  // Fetch cards
  useEffect(() => {
    async function fetchCards() {
      setIsLoading(true);
      setLoadingMessage('Loading projects...');
      setError(null);
      try {
        const username = localStorage.getItem('loggedInUser');
        const res = await fetch(`/api/prd?username=${username}`);
        if (!res.ok) throw new Error('Failed to fetch cards');
        const data = await res.json();
        setCards(data);
      } catch (err: any) {
        setError(err.message);
        setCards([]);
      }
      setIsLoading(false);
    }
    fetchCards();
  }, []);

  // Close modals on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        showCreateModal &&
        createRef.current &&
        !createRef.current.contains(e.target as Node)
      ) {
        setShowCreateModal(false);
      }
      if (
        showEditModal &&
        editRef.current &&
        !editRef.current.contains(e.target as Node)
      ) {
        setShowEditModal(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showCreateModal, showEditModal]);

  /** API helpers **/
  async function createCard(title: string) {
    const username = localStorage.getItem('loggedInUser');
    const res = await fetch('/api/prd', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, status: 'new', username }),
    });
    if (!res.ok) throw new Error('Failed to create card');
    const data = await res.json();

    return data;
  }

  async function updateCardOnServer(id: string, updates: Partial<Card>) {
    const res = await fetch(`/api/prd/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!res.ok) throw new Error('Failed to update card');
    const data = await res.json();

    return data;
  }

  /** Helper Functions **/
  function getStatusColor(status: string) {
    switch (status) {
      case 'new':
        return 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-300';
      case 'inprogress':
        return 'bg-yellow-200 dark:bg-yellow-800 text-yellow-800 dark:text-yellow-200';
      case 'done':
        return 'bg-green-200 dark:bg-green-800 text-green-800 dark:text-green-200';
      default:
        return 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-300';
    }
  }

  /** Actions **/
  function openCreateModal() {
    setNewTitle('');
    setShowCreateModal(true);
  }

  async function saveNewCard() {
    if (!newTitle.trim()) return;
    try {
      const response = await createCard(newTitle);
      const newCard = { ...response.card };
      setCards((prev) => [newCard, ...prev]);
      setShowCreateModal(false);
    } catch (err: any) {
      setError(err.message);
    }
  }

  function openEditModal(e: React.MouseEvent, index: number) {
    e.stopPropagation();
    setEditIndex(index);
    setEditTitle(cards[index].title);
    setShowEditModal(true);
  }

  async function saveEditedCard() {
    if (editIndex === null) return;
    const updatedCards = [...cards];
    updatedCards[editIndex].title = editTitle;
    setCards(updatedCards);
    try {
      await updateCardOnServer(updatedCards[editIndex].id, {
        title: editTitle,
      });
      setShowEditModal(false);
    } catch (err: any) {
      setError(err.message);
    }
  }

  function goToPRD(id: string) {
    if (!id.trim()) return;

    router.push(`/PRD/${id}/versionHistory`);
  }

  async function handleStatusChange(id: string, newStatus: string) {
    const oldCards = [...cards];
    setCards((prev) =>
      prev.map((card) =>
        card.id === id ? { ...card, status: newStatus } : card
      )
    );
    try {
      await updateCardOnServer(id, { status: newStatus });
    } catch (err: any) {
      setError(err.message);
      setCards(oldCards);
    }
  }

  /** UI **/
  if (error) return <div className='p-4 text-red-600'>{error}</div>;

  return (
    <div className='flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-200'>
      {/* Main */}
      <main className='flex-grow w-full px-4 py-4 m-0'>
        <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6'>
          <h2 className='text-5xl font-bold text-gray-900 dark:text-white'>
            PROJECT REQUIREMENT DOCUMENT
          </h2>
          <button
            onClick={openCreateModal}
            className='bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
          >
            Create New Project
          </button>
        </div>

        {/* Project Cards */}
        <div className='grid grid-cols-4 gap-3'>
          {cards.map((card, index) => (
            <div
              key={card.id}
              onClick={() => goToPRD(card.id)}
              className='block bg-gray-100 dark:bg-gray-800/50 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group cursor-pointer'
            >
              <div className='flex items-center justify-center h-20 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-bold text-2xl'>
                {card.title.slice(0, 2).toUpperCase()}
              </div>
              <div className='p-3'>
                <div className='flex items-center justify-between mb-1'>
                  <h3 className='text-sm font-semibold text-gray-900 dark:text-white truncate group-hover:text-blue-600'>
                    {card.title}
                  </h3>
                  <select
                    value={card.status || 'new'}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) =>
                      handleStatusChange(card.id, e.target.value)
                    }
                    className={`rounded-full text-xs font-medium px-2 py-0.5 cursor-pointer border-none outline-none ${getStatusColor(
                      card.status || 'new'
                    )}`}
                  >
                    <option value='new'>New</option>
                    <option value='inprogress'>In Progress</option>
                    <option value='done'>Done</option>
                  </select>
                </div>
                <p className='text-xs text-blue-600 dark:text-blue-400 font-bold mb-0.5'>
                  Author: {card.author || 'Unknown'}
                </p>
                <p className='text-xs text-blue-600 dark:text-blue-400 font-bold'>
                  Created:{' '}
                  {new Date(card.createdAt || Date.now()).toLocaleDateString(
                    undefined,
                    {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    }
                  )}
                </p>
                <button
                  onClick={(e) => openEditModal(e, index)}
                  className='absolute top-2 right-2 p-1 rounded-full hover:bg-gray-100'
                >
                  <Edit className='w-4 h-4 text-gray-600' />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Create Modal */}
      {showCreateModal && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
          <div
            ref={createRef}
            className='bg-white rounded-lg shadow-lg w-80 p-6'
          >
            <h2 className='text-lg font-semibold mb-4'>Create New Project</h2>
            <input
              type='text'
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder='Enter project title'
              className='w-full border border-gray-300 rounded-md px-3 py-2 mb-4 outline-none focus:ring-2 focus:ring-blue-400'
            />
            <div className='flex justify-end space-x-2'>
              <button
                onClick={() => setShowCreateModal(false)}
                className='px-4 py-2 bg-gray-200 rounded-md'
              >
                Cancel
              </button>
              <button
                onClick={saveNewCard}
                className='px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600'
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
          <div ref={editRef} className='bg-white rounded-lg shadow-lg w-80 p-6'>
            <h2 className='text-lg font-semibold mb-4'>Edit Project Title</h2>
            <input
              type='text'
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className='w-full border border-gray-300 rounded-md px-3 py-2 mb-4 outline-none focus:ring-2 focus:ring-blue-400'
            />
            <div className='flex justify-end space-x-2'>
              <button
                onClick={() => setShowEditModal(false)}
                className='px-4 py-2 bg-gray-200 rounded-md'
              >
                Cancel
              </button>
              <button
                onClick={saveEditedCard}
                className='px-4 py-2 bg-primary text-white rounded-md'
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
      <OverlaySpinner show={isLoading} label={loadingMessage} />
    </div>
  );
}
