import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, FileJson } from 'lucide-react';

export default function Onboarding() {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    setError('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:8081/api/v1/users/prefill', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to upload Prefill JSON');
      }

      const data = await response.json();
      localStorage.setItem('taxfil_user_id', data.userId);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center max-w-2xl mx-auto">
      <div className="bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full text-sm font-semibold mb-8 animate-fade-in inline-flex items-center">
        <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span>
        AY 2026-27 Forms Available
      </div>
      
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
        Welcome to your <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
          Intelligent Filing Workspace
        </span>
      </h1>
      
      <p className="text-lg text-slate-600 dark:text-slate-400 mb-12">
        We noticed you are a new user. Upload your Income Tax Prefill JSON to instantly populate your Personal Information.
      </p>

      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 w-full mb-8">
        <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-8 text-center bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 transition-colors">
          <input
            type="file"
            id="prefill-upload"
            className="hidden"
            accept=".json"
            onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
          />
          <label htmlFor="prefill-upload" className="cursor-pointer flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
              <FileJson size={32} />
            </div>
            <span className="text-slate-700 dark:text-slate-200 font-medium text-lg">
              {file ? file.name : "Select Prefill JSON"}
            </span>
            <span className="text-slate-400 text-sm mt-2">Downloaded from incometax.gov.in</span>
          </label>

          {file && (
            <button
              onClick={handleFileUpload}
              disabled={isUploading}
              className="mt-6 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-lg shadow-blue-600/30 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:transform-none w-full flex items-center justify-center"
            >
              {isUploading ? 'Extracting Data...' : 'Upload & Continue'}
              {!isUploading && <ArrowRight className="ml-2 w-5 h-5" />}
            </button>
          )}
          {error && <div className="mt-4 text-red-500 font-medium">{error}</div>}
        </div>
      </div>

      <div className="text-sm text-slate-500">
        Or <button onClick={() => navigate('/wizard')} className="text-blue-600 font-semibold hover:underline">skip and enter manually</button>
      </div>
    </div>
  );
}
