import React from 'react';
import { Birthday } from '../types';
import BirthdayItem from './BirthdayItem';
import { getNextBirthdayDate } from '../utils/dateUtils';

interface BirthdayListProps {
  birthdays: Birthday[];
  onEdit: (birthday: Birthday) => void;
  onDelete: (id: string) => void;
  onSend: (message: string) => void;
}

const BirthdayList: React.FC<BirthdayListProps> = ({ birthdays, onEdit, onDelete, onSend }) => {
  if (birthdays.length === 0) {
    return (
      <div className="text-center py-20 px-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
        <div className="bg-indigo-100 dark:bg-indigo-900/50 rounded-full w-24 h-24 mx-auto flex items-center justify-center mb-6">
            <i className="fas fa-calendar-plus text-5xl text-indigo-500"></i>
        </div>
        <h2 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-2">No Birthdays Yet</h2>
        <p className="text-slate-500 dark:text-slate-400">Click the '+' button to add your first reminder!</p>
      </div>
    );
  }

  const sortedBirthdays = [...birthdays].sort((a, b) => {
    const dateA = getNextBirthdayDate(a.dob);
    const dateB = getNextBirthdayDate(b.dob);
    return dateA.getTime() - dateB.getTime();
  });

  return (
    <div className="space-y-4">
      {sortedBirthdays.map(birthday => (
        <BirthdayItem key={birthday.id} birthday={birthday} onEdit={onEdit} onDelete={onDelete} onSend={onSend} />
      ))}
    </div>
  );
};

export default BirthdayList;