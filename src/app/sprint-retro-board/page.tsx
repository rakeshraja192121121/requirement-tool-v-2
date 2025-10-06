'use client';
import HeaderRetro from '@/components/ui/HeaderRetro';
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Edit } from 'lucide-react';
import { Button, TextArea } from 'turbify-ui-elements';

interface Item {
  _id: string;
  description: string;
  type: string;
}

interface EditPopup {
  show: boolean;
  id: string | null;
  text: string;
  type: string;
}

interface AddPopup {
  show: boolean;
  description: string;
  type: string;
}

interface DeletePopup {
  show: boolean;
  id: string | null;
}

type RetroType = 'well' | 'improve' | 'action';

export default function Home() {
  const [data, setData] = useState<Item[]>([]);
  const [editPopup, setEditPopup] = useState<EditPopup>({
    show: false,
    id: null,
    text: '',
    type: '',
  });
  const [addPopup, setAddPopup] = useState<AddPopup>({
    show: false,
    description: '',
    type: '',
  });
  const [deletePopup, setDeletePopup] = useState<DeletePopup>({
    show: false,
    id: null,
  });

  // Fetch data from server
  const fetchData = async () => {
    try {
      const response = await fetch('/api/Retro');
      const result = await response.json();
      setData(result.data || []);
    } catch (error) {
      console.error('Fetch error:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addItem = async (description: string, type: string) => {
    if (!description.trim()) return;
    try {
      const response = await fetch('/api/Retro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description, type: type.toLowerCase() }),
      });
      const result = await response.json();
      setData((prev) => [...prev, result.newItem]);
      setAddPopup({ show: false, description: '', type: '' });

      fetchData();
    } catch (error) {
      console.error('Add error:', error);
    }
  };

  const deleteItem = async () => {
    if (!deletePopup.id) return;
    try {
      await fetch(`/api/Retro/${deletePopup.id}`, { method: 'DELETE' });
      setData((prev) => prev.filter((item) => item._id !== deletePopup.id));
      setDeletePopup({ show: false, id: null });
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const updateItem = async () => {
    const { id, text } = editPopup;
    if (!id || !text.trim()) return;
    try {
      const response = await fetch(`/api/Retro/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: text }),
      });

      if (response.ok) {
        setData((prev) =>
          prev.map((item) =>
            item._id === id ? { ...item, description: text } : item
          )
        );
        setEditPopup({ show: false, id: null, text: '', type: '' });
      } else {
        console.error('Update failed:', await response.json());
      }
    } catch (error) {
      console.error('Update error:', error);
    }
  };

  const renderCards = (typeLabel: string, color: string) => {
    const cards = data
      .filter((item) => item?.type === typeLabel)
      .map((item) => (
        <Card
          key={item._id}
          className={`m-0.5 ${color} relative rounded-none w-full min-h-[130px]`}
        >
          <CardContent className='text-xs font-bold break-words p-4'>
            {item.description}
            <div className=' absolute flex top-[5px] mt-6 right-[0.5rem] '>
              {/* Delete */}
              <svg
                onClick={() => setDeletePopup({ show: true, id: item._id })}
                className='w-6 h-6 absolute bottom-0 right-0 cursor-pointer delete-icon'
                xmlns='http://www.w3.org/2000/svg'
                fill='none'
                viewBox='0 0 24 24'
              >
                <path
                  stroke='currentColor'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='2'
                  d='M5 7h14m-9 3v8m4-8v8M10 3h4a1 1 0 0 1 1 1v3H9V4a1 1 0 0 1 1-1ZM6 7h12v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7Z'
                />
              </svg>

              {/* Edit */}
              <Edit
                onClick={() => {
                  console.log('Edit clicked');
                  setEditPopup({
                    show: true,
                    id: item._id,
                    type: item.type,
                    text: item.description,
                  });
                }}
                className='w-5 h-5 absolute bottom-0 right-6 cursor-pointer edit-icon'
              />
            </div>
          </CardContent>
        </Card>
      ));

    // Add create card at the end
    const createCard = (
      <Card
        key={`create-${typeLabel}`}
        className='m-0.5 bg-gray-100 border-2 border-dashed border-gray-300 hover:border-gray-400 cursor-pointer relative rounded-none w-full h-[50px] flex items-center justify-center'
        onClick={() => setAddPopup({ show: true, type: typeLabel, description: '' })}
      >
        <CardContent className='flex items-center justify-center p-1 text-gray-500 hover:text-gray-700'>
          <svg
            className='w-4 h-4 mr-1'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              d='M12 6v6m0 0v6m0-6h6m-6 0H6'
            />
          </svg>
          <span className='text-xs font-medium'>Create</span>
        </CardContent>
      </Card>
    );

    return [...cards, createCard];
  };
  const typeMapping: Record<RetroType, string> = {
    well: 'What went well',
    improve: 'What can be improved',
    action: 'Action items',
  };

  return (
    <div className='relative overflow-hidden'>
      {editPopup.show && (
        <div className='fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4'>
          <div className='bg-white p-6 rounded-lg w-full max-w-[400px] shadow-lg'>
            <h1 className='text-center font-bold mb-4'>
              {typeMapping[editPopup.type as RetroType]}
            </h1>
            <TextArea
              value={editPopup.text}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                setEditPopup({ ...editPopup, text: e.target.value })
              }
              rows={4}
            />
            <div className='flex justify-end gap-3'>
              <Button
                onClick={() =>
                  setEditPopup({ show: false, id: null, text: '', type: '' })
                }
                className='cancel-button'
                style={{
                  backgroundColor: '#6b7280',
                  color: 'white',
                  padding: '8px 24px',
                  borderRadius: '6px',
                  fontWeight: '500',
                  minWidth: '80px',
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={updateItem}
                className='save-button'
                style={{
                  backgroundColor: '#059669',
                  color: 'white',
                  padding: '8px 24px',
                  borderRadius: '6px',
                  fontWeight: '500',
                  minWidth: '80px',
                }}
              >
                Save
              </Button>
            </div>
          </div>
        </div>
      )}
      {addPopup.show && (
        <div className='fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4'>
          <div className='bg-white p-6 rounded-lg w-full max-w-[400px] shadow-lg'>
            <h1 className='text-center font-bold mb-4'>
              Add {typeMapping[addPopup.type as RetroType]}
            </h1>
            <TextArea
              value={addPopup.description}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                setAddPopup({ ...addPopup, description: e.target.value })
              }
              rows={4}
            />
            <div className='flex justify-end gap-3'>
              <Button
                onClick={() =>
                  setAddPopup({ show: false, description: '', type: '' })
                }
                className='cancel-button'
                style={{
                  backgroundColor: '#6b7280',
                  color: 'white',
                  padding: '8px 24px',
                  borderRadius: '6px',
                  fontWeight: '500',
                  minWidth: '80px',
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={() => addItem(addPopup.description, addPopup.type)}
                className='save-button'
                style={{
                  backgroundColor: '#059669',
                  color: 'white',
                  padding: '8px 24px',
                  borderRadius: '6px',
                  fontWeight: '500',
                  minWidth: '80px',
                }}
              >
                Save
              </Button>
            </div>
          </div>
        </div>
      )}
      {deletePopup.show && (
        <div className='fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4'>
          <div className='bg-white p-6 rounded-lg w-full max-w-[400px] shadow-lg'>
            <h1 className='text-center font-bold mb-4'>Confirm Delete</h1>
            <p className='text-center mb-6'>
              Are you sure you want to delete this item?
            </p>
            <div className='flex justify-end gap-3'>
              <Button
                onClick={() => setDeletePopup({ show: false, id: null })}
                className='cancel-button'
                style={{
                  backgroundColor: '#6b7280',
                  color: 'white',
                  padding: '8px 24px',
                  borderRadius: '6px',
                  fontWeight: '500',
                  minWidth: '80px',
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={deleteItem}
                className='save-button'
                style={{
                  backgroundColor: '#dc2626',
                  color: 'white',
                  padding: '8px 24px',
                  borderRadius: '6px',
                  fontWeight: '500',
                  minWidth: '80px',
                }}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}

      <HeaderRetro />

      <div className='grid grid-cols-1 md:grid-cols-3 gap-4 p-4'>
        {/* What went well */}
        <div className='flex flex-col'>
          <div className='flex justify-center'>
            <label className='p-2 font-bold block text-center text-black'>
              What went well
            </label>
          </div>
          {renderCards('well', 'bg-green-200')}
        </div>

        {/* What can be improved */}
        <div className='flex flex-col'>
          <div className='flex justify-center'>
            <label className='p-2 font-bold block text-center text-black'>
              What can be improved
            </label>
          </div>
          {renderCards('improve', 'bg-red-200')}
        </div>

        {/* Action Item */}
        <div className='flex flex-col'>
          <div className='flex justify-center'>
            <label className='p-2 font-bold block text-center text-black'>
              Action Item
            </label>
          </div>
          {renderCards('action', 'bg-indigo-200')}
        </div>
      </div>
    </div>
  );
}
