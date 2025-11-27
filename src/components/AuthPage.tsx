import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import type { AuthUser, DropshippingExperience } from '../../types';

const AuthPage: React.FC = () => {
  const { login } = useAuth();
  const [formData, setFormData] = useState<Omit<AuthUser, 'experience'>>({
    fullName: '',
    email: '',
    phone: '',
    storeName: '',
  });
  const [experience, setExperience] = useState<DropshippingExperience>('Beginner');
  const [error, setError] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.values(formData).some(value => value.trim() === '')) {
      setError('All fields are required.');
      return;
    }
    setError('');
    login({ ...formData, experience });
  };

  // FIX: Using `keyof typeof formData` helps TypeScript correctly infer that `name` is a string-based key,
  // resolving the assignment error to HTML attributes like `id`, `name`, and `htmlFor`.
  const InputField: React.FC<{ name: keyof typeof formData; type: string; placeholder: string; value: string; }> = 
    ({ name, type, placeholder, value }) => (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-gray-700">{placeholder}</label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        required
        className="mt-1 w-full p-3 rounded-lg bg-gray-50 border-2 border-gray-200 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-200 transition-all"
      />
    </div>
  );

  const ExperienceSelector: React.FC<{ selected: DropshippingExperience; onSelect: (exp: DropshippingExperience) => void; }> = 
    ({ selected, onSelect }) => (
    <div>
        <label className="text-sm font-medium text-gray-700">Dropshipping Experience</label>
        <div className="mt-2 grid grid-cols-3 gap-2 rounded-lg bg-gray-100 p-1 border">
            {(['Beginner', 'Intermediate', 'Expert'] as DropshippingExperience[]).map(exp => (
                <button
                    key={exp}
                    type="button"
                    onClick={() => onSelect(exp)}
                    className={`px-4 py-2 text-sm font-semibold rounded-md transition-all ${
                        selected === exp ? 'bg-indigo-600 text-white shadow' : 'text-gray-600 hover:bg-gray-200'
                    }`}
                >
                    {exp}
                </button>
            ))}
        </div>
    </div>
  );

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-4 font-sans">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg space-y-6">
        <div className="text-center">
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center font-bold text-white text-lg mx-auto">DCI</div>
            <h1 className="text-2xl font-bold text-gray-800 mt-3">Welcome to DropCheck India</h1>
            <p className="text-gray-500">Enter your details to get started.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField name="fullName" type="text" placeholder="Full Name" value={formData.fullName} />
          <InputField name="email" type="email" placeholder="Email Address" value={formData.email} />
          <InputField name="phone" type="tel" placeholder="Phone Number" value={formData.phone} />
          <InputField name="storeName" type="text" placeholder="Your Store Name" value={formData.storeName} />
          <ExperienceSelector selected={experience} onSelect={setExperience} />
          
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="w-full px-4 py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow-md hover:bg-indigo-700 active:scale-[.98] transition-all"
          >
            Continue to App
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;