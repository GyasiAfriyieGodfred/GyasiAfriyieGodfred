import React, { useState, useEffect, useCallback } from 'react';
import { Birthday } from './types';
import { getBirthdays, saveBirthdays } from './services/localStorageService';
import BirthdayList from './components/BirthdayList';
import Header from './components/Header';
import AddEditBirthdayModal from './components/AddEditBirthdayModal';
import Toast from './components/Toast';

const App: React.FC = () => {
  const [birthdays, setBirthdays] = useState<Birthday[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBirthday, setEditingBirthday] = useState<Birthday | null>(null);
  const [toastMessage, setToastMessage] = useState<string>('');

  useEffect(() => {
    setBirthdays(getBirthdays());
  }, []);

  const handleSaveBirthday = useCallback((birthday: Birthday) => {
    let updatedBirthdays;
    if (editingBirthday) {
      updatedBirthdays = birthdays.map(b => (b.id === birthday.id ? birthday : b));
    } else {
      updatedBirthdays = [...birthdays, birthday];
    }
    setBirthdays(updatedBirthdays);
    saveBirthdays(updatedBirthdays);
    setEditingBirthday(null);
    setIsModalOpen(false);
    setToastMessage(editingBirthday ? 'Reminder updated successfully!' : 'Reminder saved successfully!');
  }, [birthdays, editingBirthday]);

  const handleEditBirthday = useCallback((birthday: Birthday) => {
    setEditingBirthday(birthday);
    setIsModalOpen(true);
  }, []);

  const handleDeleteBirthday = useCallback((id: string) => {
    if (window.confirm('Are you sure you want to delete this reminder?')) {
      const updatedBirthdays = birthdays.filter(b => b.id !== id);
      setBirthdays(updatedBirthdays);
      saveBirthdays(updatedBirthdays);
      setToastMessage('Reminder deleted.');
    }
  }, [birthdays]);

  const handleOpenModal = () => {
    setEditingBirthday(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingBirthday(null);
  };

  const handleShowToast = (message: string) => {
    setToastMessage(message);
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
      <Header />
      <main className="container mx-auto p-4 md:p-6">
        <BirthdayList 
          birthdays={birthdays} 
          onEdit={handleEditBirthday} 
          onDelete={handleDeleteBirthday}
          onSend={handleShowToast}
        />
      </main>
      <button
        onClick={handleOpenModal}
        className="fixed bottom-8 right-8 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        aria-label="Add new birthday reminder"
      >
        <i className="fas fa-plus text-2xl"></i>
      </button>
      <AddEditBirthdayModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveBirthday}
        initialData={editingBirthday}
      />
    </div>
  );
};

export default App;