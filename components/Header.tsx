
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-md">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
                <i className="fas fa-birthday-cake text-white text-2xl"></i>
            </div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">
                RememberMe
            </h1>
        </div>
        <p className="hidden md:block text-slate-500 dark:text-slate-400">Your Personal AI Birthday Assistant</p>
      </div>
    </header>
  );
};

export default Header;
