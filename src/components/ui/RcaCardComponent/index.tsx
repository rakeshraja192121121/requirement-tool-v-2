'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from 'turbify-ui-elements';
import { Edit } from 'lucide-react';

// // Mock trackEvent function
// const trackEvent = (event: string, data?: unknown) => {
//   console.log('Track Event:', event, data);
// };

interface RowCardProps {
  sNo: number;
  epicName: string;
  title: string;
  id: string;
  onClick: (id: string) => void;
  onEdit: (id: string, epicName: string, title: string) => void;
}

const RowCard: React.FC<RowCardProps> = ({
  sNo,
  epicName,
  title,
  id,
  onClick,
  onEdit,
}) => (
  <div
    className='flex items-center w-full min-h-[60px] bg-white rounded-md px-6 mb-4 mt-7 select-none hover:!bg-gray-200 relative'
    style={{ boxShadow: 'rgba(0, 0, 0, 0.24) 0px 3px 8px' }}
  >
    <div className='w-12 font-bold text-lg text-[#334e68]'>{sNo}</div>
    <div
      className='w-44 text-base font-normal text-gray-900 truncate pl-4'
      title={epicName}
    >
      {epicName}
    </div>
    <div
      className='flex-1 text-base text-gray-800 truncate pl-5 cursor-pointer'
      title={title}
      onClick={() => {
        onClick(id);
      }}
    >
      {title}
    </div>

    <Edit
      onClick={(e) => {
        e.stopPropagation();

        onEdit(id, epicName, title);
      }}
      className='absolute right-4 p-1 w-7 h-7 cursor-pointer edit-icon'
    />
  </div>
);

interface Card {
  _id: string;
  epicName: string;
  title: string;
}

const RootCauseAnalysis: React.FC = () => {
  const router = useRouter();
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [editMode, setEditMode] = useState<boolean>(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [newEpicName, setNewEpicName] = useState<string>('');
  const [newTitle, setNewTitle] = useState<string>('');

  useEffect(() => {
    async function fetchCards() {
      setLoading(true);

      try {
        const res = await fetch('/api/rcacards');
        if (res.ok) {
          const cardsData = await res.json();
          setCards(Array.isArray(cardsData) ? cardsData : cardsData.data || []);
        }
      } catch (err) {
        console.error('Error fetching cards:', err);
      }
      setLoading(false);
    }
    fetchCards();
  }, []);

  const handleCreateClick = () => {
    setEditMode(false);
    setNewEpicName('');
    setNewTitle('');
    setShowModal(true);
  };

  const handleEditClick = (id: string, epicName: string, title: string) => {
    setEditMode(true);
    setEditId(id);
    setNewEpicName(epicName);
    setNewTitle(title);
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!newEpicName.trim() || !newTitle.trim()) {
      alert('Epic Name and Title are required');
      return;
    }

    try {
      if (editMode) {
        const res = await fetch(`/api/rcacards?id=${editId}`, {
          method: 'PATCH',
          body: JSON.stringify({
            epicName: newEpicName.trim(),
            title: newTitle.trim(),
          }),
          headers: { 'Content-Type': 'application/json' },
        });
        if (res.ok) {
          setCards(
            cards.map((card) =>
              card._id === editId
                ? {
                    ...card,
                    epicName: newEpicName.trim(),
                    title: newTitle.trim(),
                  }
                : card
            )
          );
          setShowModal(false);
        } else {
          alert('Failed to update card');
        }
      } else {
        const res = await fetch('/api/rcacards', {
          method: 'POST',
          body: JSON.stringify({
            epicName: newEpicName.trim(),
            title: newTitle.trim(),
          }),
          headers: { 'Content-Type': 'application/json' },
        });
        if (res.ok) {
          const newCard: Card = await res.json();

          setCards([newCard, ...cards]);
          setShowModal(false);
        } else {
          alert('Failed to create card');
        }
      }
    } catch (err) {
      alert(editMode ? 'Error updating card' : 'Error creating card');
      console.error(err);
    }
  };

  const handleCardClick = (id: string) => {
    router.push(`/RCA/${id}`);
  };

  return (
    <div className='w-full px-10 pt-2 pb-10 box-border bg-white font-sans'>
      <div className='flex justify-between items-center mb-1.5'>
        <h1 className='text-3xl font-bold text-gray-900'>
          Root Cause Analysis
        </h1>
        <Button onClick={handleCreateClick} className='bg-black text-white'>
          + Create
        </Button>
      </div>

      {loading && <p>Loading RCA cards...</p>}
      {!loading && cards.length === 0 && <p>No RCA cards found. Create one.</p>}
      {!loading &&
        cards.map((card: Card, i: number) => (
          <RowCard
            key={card._id}
            sNo={i + 1}
            epicName={card.epicName}
            title={card.title}
            id={card._id}
            onClick={handleCardClick}
            onEdit={handleEditClick}
          />
        ))}

      {showModal && (
        <div
          className='fixed inset-0 bg-black/30 flex justify-center items-center z-[1000]'
          onClick={() => {
            setShowModal(false);
          }}
        >
          <div
            className='bg-white rounded-lg p-6 max-w-md w-full shadow-lg'
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          >
            <h2 className='text-xl font-normal mb-4'>
              {editMode ? 'Edit RCA Card' : 'Create New RCA Card'}
            </h2>
            <div className='mb-4'>
              <input
                type='text'
                placeholder='Epic Name'
                value={newEpicName}
                onChange={(e) => setNewEpicName(e.target.value)}
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
              />
            </div>
            <div className='mb-6'>
              <input
                type='text'
                placeholder='Title'
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
              />
            </div>
            <div className='flex justify-end gap-4'>
              <Button
                onClick={() => {
                  setShowModal(false);
                }}
                className='cancel-button'
              >
                Cancel
              </Button>
              <Button onClick={handleSave} className='save-button'>
                Save
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RootCauseAnalysis;
