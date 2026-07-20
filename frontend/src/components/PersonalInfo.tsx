import React, { useState } from 'react';

type DataSource = 'MANUAL_ENTRY' | 'IMPORTED_PREFILL_JSON' | 'IMPORTED_AIS' | 'SYSTEM_DERIVED';

interface FieldData {
  value: string;
  source: DataSource;
}

export default function PersonalInfo() {
  const [mode, setMode] = useState<'VIEW' | 'EDIT' | 'IMPORT'>('VIEW');
  
  // Simulated initial state (in reality, fetched from backend based on user ID)
  const [data, setData] = useState({
    pan: { value: 'ACLLP9947P', source: 'IMPORTED_PREFILL_JSON' as DataSource },
    firstName: { value: 'LINGA REDDY', source: 'IMPORTED_PREFILL_JSON' as DataSource },
    lastName: { value: 'MEDHAK', source: 'IMPORTED_PREFILL_JSON' as DataSource },
    fatherName: { value: 'VENKAT REDDY MEDHAK', source: 'IMPORTED_PREFILL_JSON' as DataSource },
    dob: { value: '1983-01-05', source: 'IMPORTED_PREFILL_JSON' as DataSource },
    aadhaar: { value: 'NxgxNzQ1Mzg1NDc5', source: 'IMPORTED_PREFILL_JSON' as DataSource },
    mobile: { value: '8977271154', source: 'IMPORTED_PREFILL_JSON' as DataSource },
    email: { value: 'LINGA.MEDHAK@gmail.com', source: 'IMPORTED_PREFILL_JSON' as DataSource },
    bankAccount: { value: '31256417120', source: 'IMPORTED_PREFILL_JSON' as DataSource },
    bankIfsc: { value: 'SBIN0012971', source: 'IMPORTED_PREFILL_JSON' as DataSource },
  });

  const getSourceBadge = (source: DataSource) => {
    switch (source) {
      case 'IMPORTED_PREFILL_JSON':
        return <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">Prefill JSON</span>;
      case 'MANUAL_ENTRY':
        return <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-700">Manual</span>;
      default:
        return null;
    }
  };

  const handleManualEdit = (field: keyof typeof data, newValue: string) => {
    setData({
      ...data,
      [field]: { value: newValue, source: 'MANUAL_ENTRY' }
    });
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
      <div className="flex justify-between items-center mb-6 border-b border-slate-200 dark:border-slate-700 pb-4">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Personal Information</h2>
        <div className="space-x-2">
          {mode !== 'VIEW' && (
            <button 
              onClick={() => setMode('VIEW')}
              className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
          )}
          <button 
            onClick={() => setMode(mode === 'EDIT' ? 'VIEW' : 'EDIT')}
            className={`px-4 py-1.5 text-sm font-medium text-white rounded-lg transition-colors shadow-sm ${mode === 'EDIT' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            {mode === 'EDIT' ? 'Save Changes' : 'Edit Details'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
        
        {/* Field Name */}
        <div className="col-span-1">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            First Name
          </label>
          {mode === 'EDIT' ? (
            <input 
              type="text" 
              value={data.firstName.value} 
              onChange={(e) => handleManualEdit('firstName', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            />
          ) : (
            <div className="flex items-center space-x-2">
              <span className="text-slate-800 font-medium">{data.firstName.value || 'Not provided'}</span>
              {getSourceBadge(data.firstName.source)}
            </div>
          )}
        </div>

        {/* Field Last Name */}
        <div className="col-span-1">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            Last Name
          </label>
          {mode === 'EDIT' ? (
            <input 
              type="text" 
              value={data.lastName.value} 
              onChange={(e) => handleManualEdit('lastName', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            />
          ) : (
            <div className="flex items-center space-x-2">
              <span className="text-slate-800 font-medium">{data.lastName.value || 'Not provided'}</span>
              {getSourceBadge(data.lastName.source)}
            </div>
          )}
        </div>

        {/* Field PAN */}
        <div className="col-span-1">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            PAN Number
          </label>
          {mode === 'EDIT' ? (
            <input 
              type="text" 
              value={data.pan.value} 
              disabled // PAN is generally locked after login, but keeping structure for consistency
              className="w-full px-3 py-2 border border-slate-200 bg-slate-50 text-slate-500 rounded-md cursor-not-allowed"
            />
          ) : (
            <div className="flex items-center space-x-2">
              <span className="text-slate-800 font-medium">{data.pan.value}</span>
              {getSourceBadge(data.pan.source)}
            </div>
          )}
        </div>

        {/* Field Aadhaar */}
        <div className="col-span-1">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            Aadhaar
          </label>
          {mode === 'EDIT' ? (
            <input 
              type="text" 
              value={data.aadhaar.value} 
              onChange={(e) => handleManualEdit('aadhaar', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            />
          ) : (
            <div className="flex items-center space-x-2">
              <span className="text-slate-800 font-medium">{data.aadhaar.value || 'Not provided'}</span>
              {getSourceBadge(data.aadhaar.source)}
            </div>
          )}
        </div>

        {/* Field Mobile */}
        <div className="col-span-1">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            Mobile Number
          </label>
          {mode === 'EDIT' ? (
            <input 
              type="text" 
              value={data.mobile.value} 
              onChange={(e) => handleManualEdit('mobile', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            />
          ) : (
            <div className="flex items-center space-x-2">
              <span className="text-slate-800 font-medium">{data.mobile.value || 'Not provided'}</span>
              {getSourceBadge(data.mobile.source)}
            </div>
          )}
        </div>

        {/* Field Bank Account */}
        <div className="col-span-1">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            Primary Bank Account
          </label>
          {mode === 'EDIT' ? (
            <div className="flex space-x-2">
              <input 
                type="text" 
                value={data.bankAccount.value} 
                onChange={(e) => handleManualEdit('bankAccount', e.target.value)}
                placeholder="A/C No"
                className="w-1/2 px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input 
                type="text" 
                value={data.bankIfsc.value} 
                onChange={(e) => handleManualEdit('bankIfsc', e.target.value)}
                placeholder="IFSC"
                className="w-1/2 px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <span className="text-slate-800 font-medium">A/C: {data.bankAccount.value} (IFSC: {data.bankIfsc.value})</span>
              {getSourceBadge(data.bankAccount.source)}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
