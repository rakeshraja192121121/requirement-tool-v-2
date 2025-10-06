'use client';
import React, { useEffect, useState, useRef } from 'react';

interface Runbook {
  _id?: string; // may be undefined for new rows
  day: string;
  date: string;
  time: string;
  component: string;
  owner: string;
  version: string;
  rollback: string;
  rollbackComments: string;
}

export default function RunBookEditable() {
  const emptyRow: Runbook = {
    day: '',
    date: '',
    time: '',
    component: '',
    owner: '',
    version: '',
    rollback: '',
    rollbackComments: '',
  };

  const [runbooks, setRunbooks] = useState<Runbook[]>([]);

  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Fetch existing runbooks and cleanup empty ones
  useEffect(() => {
    const fetchRunbooks = async () => {
      try {
        const res = await fetch('/api/RunBook');
        if (!res.ok) throw new Error('Failed to fetch runbooks');
        const data = await res.json();

        // Clean up empty rows
        const cleanupPromises = data
          .filter((row: Runbook) => {
            const allEmpty = (Object.keys(row) as (keyof Runbook)[])
              .filter((k) => k !== '_id')
              .every((key) => row[key] === '');
            const onlyDaySelected =
              (row.day === 'Select Day' || row.day === '') &&
              !row.date &&
              !row.time &&
              !row.component &&
              !row.owner &&
              !row.version &&
              !row.rollback &&
              !row.rollbackComments;
            return (allEmpty || onlyDaySelected) && row._id;
          })
          .map((row: Runbook) =>
            fetch(`/api/RunBook?id=${row._id}`, { method: 'DELETE' })
              .then(() => console.log('Deleted empty row:', row._id))
              .catch((err) => console.error('Failed to delete empty row:', err))
          );

        await Promise.all(cleanupPromises);

        // Filter out deleted rows and add empty row
        const validRows = data.filter((row: Runbook) => {
          const allEmpty = (Object.keys(row) as (keyof Runbook)[])
            .filter((k) => k !== '_id')
            .every((key) => row[key] === '');
          const onlyDaySelected =
            (row.day === 'Select Day' || row.day === '') &&
            !row.date &&
            !row.time &&
            !row.component &&
            !row.owner &&
            !row.version &&
            !row.rollback &&
            !row.rollbackComments;
          return !(allEmpty || onlyDaySelected);
        });

        setRunbooks([...validRows, { ...emptyRow }]);
      } catch (err) {
        console.error('Error fetching runbooks:', err);
      }
    };
    fetchRunbooks();
  }, []);

  // Handle input changes
  const handleChange = (index: number, field: keyof Runbook, value: string) => {
    const updated = [...runbooks];
    updated[index][field] = value;
    setRunbooks(updated);
  };

  // Handle save with debounce
  const handleSave = (row: Runbook, index: number) => {
    // Clear existing timeout
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    // Set new timeout for debounced save
    saveTimeoutRef.current = setTimeout(() => {
      console.log('Timeout triggered for row:', row);

      // Check if all fields are empty
      const allEmpty = (Object.keys(row) as (keyof Runbook)[])
        .filter((k) => k !== '_id')
        .every((key) => row[key] === '');

      // Check if only day is selected without meaningful data
      const onlyDaySelected =
        (row.day === 'Select Day' || row.day === '') &&
        !row.date &&
        !row.time &&
        !row.component &&
        !row.owner &&
        !row.version &&
        !row.rollback &&
        !row.rollbackComments;

      const isEmpty = allEmpty || onlyDaySelected;

      console.log(
        'Delete check - isEmpty:',
        isEmpty,
        'has _id:',
        !!row._id,
        'allEmpty:',
        allEmpty,
        'onlyDaySelected:',
        onlyDaySelected
      );

      if (isEmpty && row._id) {
        console.log('Calling DELETE API for row ID:', row._id);
        fetch(`/api/RunBook?id=${row._id}`, { method: 'DELETE' })
          .then(() => {
            console.log('Row deleted successfully');
            setRunbooks((prev) => prev.filter((r) => r._id !== row._id));
          })
          .catch((err) => console.error('Failed to delete:', err));
      } else if (!isEmpty) {
        console.log('Row has content, saving...');
        handleBlur(row, index);
      } else {
        console.log('Row is empty but no _id, skipping');
      }
    }, 5000);
  };

  // Handle blur (save/update row)
  const handleBlur = async (row: Runbook, index: number) => {
    // check if all fields empty (excluding _id)
    const isEmpty = (Object.keys(row) as (keyof Runbook)[])
      .filter((k) => k !== '_id')
      .every((key) => row[key] === '');

    if (isEmpty && row._id) {
      // call DELETE API
      try {
        await fetch(`/api/RunBook?id=${row._id}`, { method: 'DELETE' });
        setRunbooks((prev) => prev.filter((r) => r._id !== row._id));
      } catch (err) {
        console.error('Failed to delete:', err);
      }
      return;
    }

    if (!isEmpty) {
      if (row._id) {
        // update existing row
        try {
          await fetch(`/api/RunBook?id=${row._id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(row),
          });
        } catch (err) {
          console.error('Failed to update row:', err);
        }
      } else {
        // new row → POST with any data
        try {
          console.log('Sending POST request with data:', row);
          const res = await fetch('/api/RunBook', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(row),
          });
          console.log('Response status:', res.status);
          const data = await res.json();
          console.log('Response data:', data);

          if (!res.ok) {
            console.error('API Error:', data);
            return;
          }

          // replace temp row with returned _id
          const updated = [...runbooks];
          updated[index] = data;
          setRunbooks(updated);
        } catch (err) {
          console.error('Failed to create row:', err);
        }
      }
    }

    // always ensure empty row at the end
    const last = runbooks[runbooks.length - 1];
    const hasAnyContent = (Object.keys(last) as (keyof Runbook)[])
      .filter((k) => k !== '_id')
      .some((key) => last[key] !== '');
    if (hasAnyContent) setRunbooks((prev) => [...prev, { ...emptyRow }]);
  };

  return (
    <div className='w-full p-4 font-display bg-background-light dark:bg-background-dark text-gray-800 dark:text-gray-200 min-h-screen'>
      <header className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 dark:text-white'>
          RUNBOOK
        </h1>
      </header>

      <div className='bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-visible'>
        <div className='table-responsive'>
          <table className='w-full text-sm text-left'>
            <thead className='bg-gray-50 dark:bg-gray-800 text-xs uppercase text-gray-700 dark:text-gray-400'>
              <tr>
                <th className='px-2 py-3'>Day</th>
                <th className='px-2 py-3'>Date</th>
                <th className='px-2 py-3'>Time</th>
                <th className='px-2 py-3 w-80'>Component</th>
                <th className='px-2 py-3'>Owner</th>
                <th className='px-2 py-3'>Version</th>
                <th className='px-2 py-3 text-center'>Rollback</th>
                <th className='px-2 py-3'>Rollback Comments</th>
              </tr>
            </thead>
            <tbody>
              {runbooks.map((rb, index) => (
                <React.Fragment key={rb._id || index}>
                  <tr className='border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 even:bg-background-light dark:even:bg-background-dark'>
                    {(
                      [
                        'day',
                        'date',
                        'time',
                        'component',
                        'owner',
                        'version',
                        'rollback',
                        'rollbackComments',
                      ] as (keyof Runbook)[]
                    ).map((field) => (
                      <td
                        className={`px-2 py-2 ${
                          field === 'component' ? 'align-top' : ''
                        }`}
                        key={field}
                      >
                        {field === 'component' ? (
                          <textarea
                            value={(rb[field] as string) || ''}
                            onChange={(e) =>
                              handleChange(index, field, e.target.value)
                            }
                            onBlur={() => handleSave(rb, index)}
                            className='w-full bg-transparent outline-none dark:text-gray-200 resize-none min-h-[40px] overflow-hidden'
                            rows={1}
                            onInput={(e) => {
                              const target = e.target as HTMLTextAreaElement;
                              target.style.height = 'auto';
                              target.style.height = target.scrollHeight + 'px';
                            }}
                          />
                        ) : field === 'owner' ? (
                          <input
                            type='text'
                            value={(rb[field] as string) || ''}
                            onChange={(e) =>
                              handleChange(index, field, e.target.value)
                            }
                            onBlur={() => handleSave(rb, index)}
                            className='w-full bg-transparent outline-none dark:text-gray-200'
                          />
                        ) : field === 'day' ? (
                          <select
                            value={(rb[field] as string) || ''}
                            onChange={(e) =>
                              handleChange(index, field, e.target.value)
                            }
                            onBlur={() => handleSave(rb, index)}
                            className={`w-full bg-transparent outline-none dark:text-gray-200 ${
                              (rb[field] as string) ? 'appearance-none' : ''
                            }`}
                          >
                            <option value=''>Select Day</option>
                            <option value='Sunday'>Sunday</option>
                            <option value='Monday'>Monday</option>
                            <option value='Tuesday'>Tuesday</option>
                            <option value='Wednesday'>Wednesday</option>
                            <option value='Thursday'>Thursday</option>
                            <option value='Friday'>Friday</option>
                            <option value='Saturday'>Saturday</option>
                          </select>
                        ) : (
                          <input
                            type={
                              field === 'date'
                                ? 'date'
                                : field === 'time'
                                ? 'time'
                                : 'text'
                            }
                            value={(rb[field] as string) || ''}
                            onChange={(e) =>
                              handleChange(index, field, e.target.value)
                            }
                            onBlur={() => handleSave(rb, index)}
                            className={`w-full bg-transparent outline-none dark:text-gray-200 ${
                              field === 'rollback' ? 'text-center' : ''
                            }`}
                            placeholder={
                              field === 'date'
                                ? 'MM/DD/YYYY'
                                : field === 'time'
                                ? '10:00AM'
                                : ''
                            }
                          />
                        )}
                      </td>
                    ))}
                  </tr>
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
