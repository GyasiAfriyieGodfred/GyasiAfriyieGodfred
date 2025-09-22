import React from 'react';
import { Birthday, ContactMethod } from '../types';
import { getDaysUntil, getNextBirthdayInfo } from '../utils/dateUtils';

interface BirthdayItemProps {
  birthday: Birthday;
  onEdit: (birthday: Birthday) => void;
  onDelete: (id: string) => void;
  onSend: (message: string) => void;
}

const BirthdayItem: React.FC<BirthdayItemProps> = ({ birthday, onEdit, onDelete, onSend }) => {
  const { formattedDate, age } = getNextBirthdayInfo(birthday.dob);
  const daysUntil = getDaysUntil(birthday.dob);

  const getSendLink = () => {
    const encodedMessage = encodeURIComponent(birthday.message);
    switch (birthday.contactMethod) {
      case ContactMethod.Email:
        return `mailto:${birthday.contactInfo}?subject=Happy Birthday!&body=${encodedMessage}`;
      case ContactMethod.WhatsApp: {
        const whatsAppNumber = birthday.contactInfo.replace(/\D/g, '');
        return `https://wa.me/${whatsAppNumber}?text=${encodedMessage}`;
      }
      case ContactMethod.SMS:
      default:
        return `sms:${birthday.contactInfo}?body=${encodedMessage}`;
    }
  };
  
  const isToday = daysUntil === 0;

  const handleSendClick = () => {
    const link = getSendLink();
    window.open(link, '_blank', 'noopener,noreferrer');
    onSend(`Opening ${birthday.contactMethod} to send your message to ${birthday.name}!`);
  };

  return (
    <div className={`bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden transition-all duration-300 ${isToday ? 'ring-4 ring-indigo-500' : 'hover:shadow-xl'}`}>
      <div className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between">
        <div className="flex items-center gap-4 mb-4 sm:mb-0">
          <div className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold ${isToday ? 'bg-indigo-500' : 'bg-slate-500'}`}>
            {daysUntil}
            <span className="text-xs font-normal ml-1 mt-2">days</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">{birthday.name}</h3>
            <p className="text-slate-500 dark:text-slate-400">
              {formattedDate} {age !== null && `(Turning ${age})`} &bull; {birthday.relation}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
          {isToday && (
            <button
              onClick={handleSendClick}
              className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg shadow-sm flex items-center gap-2 transition-colors"
            >
              <i className="fas fa-paper-plane"></i>
              Send
            </button>
          )}
          <button
            onClick={() => onEdit(birthday)}
            className="px-3 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 rounded-lg transition-colors"
            aria-label={`Edit ${birthday.name}'s reminder`}
          >
            <i className="fas fa-pencil-alt text-slate-600 dark:text-slate-300"></i>
          </button>
          <button
            onClick={() => onDelete(birthday.id)}
            className="px-3 py-2 bg-red-100 dark:bg-red-900/50 hover:bg-red-200 dark:hover:bg-red-900/80 rounded-lg transition-colors"
            aria-label={`Delete ${birthday.name}'s reminder`}
          >
            <i className="fas fa-trash-alt text-red-500 dark:text-red-400"></i>
          </button>
        </div>
      </div>
      {isToday && (
         <div className="bg-indigo-100 dark:bg-indigo-900/50 px-5 py-3 text-sm text-indigo-800 dark:text-indigo-200">
            <i className="fas fa-birthday-cake mr-2"></i>
            It's {birthday.name}'s birthday today! Don't forget to send your message.
        </div>
      )}
    </div>
  );
};

export default BirthdayItem;