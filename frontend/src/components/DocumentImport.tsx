import React, { useState } from 'react';

interface ExtractedData {
  documentType?: string;
  confidenceScore?: number;
  extractedFields?: Record<string, any>;
  status?: string;
}

export default function DocumentImport() {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [password, setPassword] = useState('');
  const [needsPassword, setNeedsPassword] = useState(false);
  const [extractedData, setExtractedData] = useState<ExtractedData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setExtractedData(null);
      setError(null);
      setNeedsPassword(false);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);
    if (password) {
      formData.append('password', password);
    }

    try {
      // Mock Filing ID 1
      const response = await fetch('http://localhost:8081/api/v1/filings/1/documents', {
        method: 'POST',
        body: formData,
      });

      if (response.status === 401) {
        const data = await response.json();
        if (data.error === 'PASSWORD_REQUIRED') {
          setNeedsPassword(true);
          setIsUploading(false);
          return;
        }
      }

      if (!response.ok) {
        throw new Error('Failed to upload document');
      }

      const data = await response.json();
      setExtractedData(data);
      setNeedsPassword(false);
      setPassword('');
    } catch (err: any) {
      setError(err.message || 'An error occurred during upload.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="bg-white/50 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl w-full max-w-3xl mx-auto mt-8">
      <h2 className="text-2xl font-semibold text-slate-800 mb-2">Import Tax Document</h2>
      <p className="text-slate-500 mb-6 text-sm">
        Upload Form 16, Broker P&L, or AIS. We accept PDF, CSV, and JSON.
      </p>

      {/* Upload Area */}
      {!extractedData && (
        <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center bg-slate-50/50 hover:bg-slate-50 transition-colors">
          <input
            type="file"
            id="file-upload"
            className="hidden"
            onChange={handleFileChange}
            accept=".pdf,.csv,.json"
          />
          <label
            htmlFor="file-upload"
            className="cursor-pointer flex flex-col items-center justify-center"
          >
            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4 text-indigo-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
            </div>
            <span className="text-slate-700 font-medium">{file ? file.name : "Click to select a file"}</span>
            <span className="text-slate-400 text-sm mt-1">or drag and drop</span>
          </label>

          {file && (
            <div className="mt-6">
              {needsPassword ? (
                <div className="animate-fade-in flex items-center justify-center space-x-2">
                  <input
                    type="password"
                    placeholder="Enter PDF password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="px-4 py-2 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-700 w-64"
                  />
                  <button
                    onClick={handleUpload}
                    disabled={isUploading || !password}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
                  >
                    {isUploading ? 'Unlocking...' : 'Unlock'}
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleUpload}
                  disabled={isUploading}
                  className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 shadow-md shadow-indigo-600/20"
                >
                  {isUploading ? 'Extracting...' : 'Upload & Extract'}
                </button>
              )}
            </div>
          )}
          {error && <div className="mt-4 text-red-500 text-sm font-medium">{error}</div>}
        </div>
      )}

      {/* Review Area */}
      {extractedData && (
        <div className="animate-fade-in">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
            <div>
              <h3 className="text-lg font-medium text-slate-800 flex items-center">
                Extracted Data
                <span className="ml-3 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                  {extractedData.documentType?.replace('_', ' ')}
                </span>
              </h3>
            </div>
            <div className="text-right">
              <div className="text-sm text-slate-500">Confidence Score</div>
              <div className={`text-xl font-bold ${extractedData.confidenceScore && extractedData.confidenceScore >= 80 ? 'text-emerald-600' : 'text-amber-500'}`}>
                {extractedData.confidenceScore}%
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {extractedData.extractedFields && Object.entries(extractedData.extractedFields).map(([key, value]) => (
              <div key={key} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                <label className="text-sm font-medium text-slate-600 capitalize w-1/3">{key.replace(/([A-Z])/g, ' $1').trim()}</label>
                <input 
                  type="text" 
                  defaultValue={value}
                  className="mt-1 sm:mt-0 px-3 py-2 border border-slate-200 rounded-md w-full sm:w-2/3 focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 bg-white"
                />
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-end space-x-3">
            <button 
              onClick={() => { setExtractedData(null); setFile(null); }}
              className="px-4 py-2 border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
            <button className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors shadow-md shadow-emerald-600/20">
              Confirm & Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
