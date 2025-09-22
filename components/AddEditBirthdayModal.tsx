import React, { useState, useEffect, useCallback } from 'react';
import { Birthday, Relation, ContactMethod } from '../types';
import { RELATION_OPTIONS } from '../constants';
import { generateBirthdayMessage } from '../services/geminiService';

interface AddEditBirthdayModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (birthday: Birthday) => void;
  initialData: Birthday | null;
}

type MessageTab = 'custom' | 'ai';

const AddEditBirthdayModal: React.FC<AddEditBirthdayModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [relation, setRelation] = useState<Relation>(Relation.Friend);
  const [message, setMessage] = useState('');
  const [contactMethod, setContactMethod] = useState<ContactMethod>(ContactMethod.SMS);
  const [contactInfo, setContactInfo] = useState('');
  
  const [activeTab, setActiveTab] = useState<MessageTab>('custom');
  const [aiMessage, setAiMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setDob(initialData.dob);
      setRelation(initialData.relation);
      setMessage(initialData.message);
      setContactMethod(initialData.contactMethod);
      setContactInfo(initialData.contactInfo);
    } else {
      setName('');
      setDob('');
      setRelation(Relation.Friend);
      setMessage('');
      setContactMethod(ContactMethod.SMS);
      setContactInfo('');
    }
    setError('');
    setAiMessage('');
    setActiveTab('custom');
  }, [initialData, isOpen]);

  const handleGenerateMessage = useCallback(async () => {
    if (!name.trim()) {
        alert("Please enter a name first to generate a message.");
        return;
    }
    setIsGenerating(true);
    setAiMessage('');
    try {
        const generatedMsg = await generateBirthdayMessage(name, relation);
        setAiMessage(generatedMsg);
    } catch (err) {
        setAiMessage("Sorry, couldn't generate a message right now. Please try again.");
    } finally {
        setIsGenerating(false);
    }
  }, [name, relation]);
  
  const useAiMessage = () => {
      setMessage(aiMessage);
      setActiveTab('custom');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !dob || !contactInfo) {
      setError('Please fill in all required fields: Name, Date of Birth, and Contact Info.');
      return;
    }
    onSave({
      id: initialData?.id || new Date().toISOString(),
      name,
      dob,
      relation,
      message: message || `Happy Birthday, ${name}!`,
      contactMethod,
      contactInfo,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">
              {initialData ? 'Edit Reminder' : 'Add New Reminder'}
            </h2>
            
            {error && <p className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-sm">{error}</p>}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Name</label>
                <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
              </div>
              <div>
                <label htmlFor="dob" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Date of Birth</label>
                <input type="date" id="dob" value={dob} onChange={(e) => setDob(e.target.value)} className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="relation" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Relation</label>
              <select id="relation" value={relation} onChange={(e) => setRelation(e.target.value as Relation)} className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                {RELATION_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>
            
            <div className="mb-4">
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">Birthday Message</label>
                <div className="border border-slate-300 dark:border-slate-600 rounded-lg">
                    <div className="flex border-b border-slate-300 dark:border-slate-600">
                        <button type="button" onClick={() => setActiveTab('custom')} className={`flex-1 py-2 text-sm font-semibold rounded-tl-md ${activeTab === 'custom' ? 'bg-indigo-500 text-white' : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>Write Your Own</button>
                        <button type="button" onClick={() => setActiveTab('ai')} className={`flex-1 py-2 text-sm font-semibold rounded-tr-md ${activeTab === 'ai' ? 'bg-indigo-500 text-white' : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>AI Suggestion</button>
                    </div>
                    
                    {activeTab === 'custom' && (
                        <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Wishing you the happiest of birthdays!" className="w-full p-3 h-28 bg-transparent focus:outline-none resize-none" />
                    )}
                    
                    {activeTab === 'ai' && (
                        <div className="p-3 text-center min-h-[140px] flex flex-col justify-center items-center">
                            {isGenerating ? (
                                <p><i className="fas fa-spinner fa-spin mr-2"></i>Generating creative message...</p>
                            ) : aiMessage ? (
                                <>
                                    <p className="text-slate-700 dark:text-slate-200 italic mb-3">"{aiMessage}"</p>
                                    <div className="flex items-center justify-center gap-3">
                                      <button type="button" onClick={useAiMessage} className="text-sm bg-green-500 hover:bg-green-600 text-white font-bold py-1 px-3 rounded-full">Use This Message</button>
                                      <button type="button" onClick={handleGenerateMessage} className="text-sm bg-slate-200 hover:bg-slate-300 dark:bg-slate-600 dark:hover:bg-slate-500 text-slate-700 dark:text-slate-200 font-bold p-2 w-8 h-8 rounded-full flex items-center justify-center" aria-label="Generate new message">
                                          <i className="fas fa-sync-alt"></i>
                                      </button>
                                    </div>
                                </>
                            ) : (
                                <button type="button" onClick={handleGenerateMessage} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg">
                                    <i className="fas fa-magic mr-2"></i>Generate with Gemini
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">Send Via</label>
              <div className="flex flex-wrap gap-4 mb-2">
                {(Object.values(ContactMethod) as ContactMethod[]).map(method => (
                  <label key={method} className="flex items-center space-x-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="contactMethod" 
                      value={method} 
                      checked={contactMethod === method} 
                      onChange={() => {
                        setContactMethod(method);
                        setContactInfo('');
                      }} 
                      className="form-radio h-4 w-4 text-indigo-600 border-slate-300 focus:ring-indigo-500"
                    />
                    <span>{method}</span>
                  </label>
                ))}
              </div>
              <input 
                type={contactMethod === ContactMethod.Email ? 'email' : 'tel'} 
                value={contactInfo} 
                onChange={(e) => setContactInfo(e.target.value)} 
                placeholder={contactMethod === ContactMethod.Email ? 'example@email.com' : 'e.g., +15551234567'}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500" required
              />
            </div>
          </div>

          <div className="bg-slate-100 dark:bg-slate-900/50 p-4 flex justify-end space-x-3">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-md text-slate-700 dark:text-slate-200 bg-transparent hover:bg-slate-200 dark:hover:bg-slate-700 font-medium">Cancel</button>
            <button type="submit" className="px-6 py-2 rounded-md text-white bg-indigo-600 hover:bg-indigo-700 font-semibold shadow-sm">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditBirthdayModal;