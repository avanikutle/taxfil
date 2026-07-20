import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

export default function Wizard() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<{form: string, reasons: string[]} | null>(null);
  
  const [answers, setAnswers] = useState({
    salary: false,
    houseProperty: false,
    capitalGains: false,
    intraday: false,
    business: false,
    foreign: false,
  });

  const handleToggle = (key: keyof typeof answers) => {
    setAnswers(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getRecommendation = async () => {
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8081/api/v1/filings/1/recommendation', answers);
      setRecommendation({
        form: res.data.recommendedForm,
        reasons: res.data.reasons
      });
      setStep(4); // Show results
    } catch (error) {
      console.error(error);
      alert('Failed to get recommendation from server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-8 mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Find your ITR Form</h2>
        <div className="flex gap-2">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className={`h-2 flex-1 rounded-full ${i <= step ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'}`} />
          ))}
        </div>
      </div>
      
      {step === 1 && (
        <div className="animate-in slide-in-from-right-4">
          <h3 className="text-xl font-semibold mb-4">Basic Income Sources</h3>
          <div className="space-y-4">
            <CheckboxItem 
              label="Salary or Pension Income" 
              checked={answers.salary} 
              onChange={() => handleToggle('salary')} 
            />
            <CheckboxItem 
              label="House Property / Rental Income" 
              checked={answers.houseProperty} 
              onChange={() => handleToggle('houseProperty')} 
            />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in slide-in-from-right-4">
          <h3 className="text-xl font-semibold mb-4">Capital Gains & Investments</h3>
          <div className="space-y-4">
            <CheckboxItem 
              label="Delivery Capital Gains (Stocks, Mutual Funds, Property)" 
              checked={answers.capitalGains} 
              onChange={() => handleToggle('capitalGains')} 
            />
            <CheckboxItem 
              label="Intraday / F&O Trading (Business Income)" 
              checked={answers.intraday} 
              onChange={() => handleToggle('intraday')} 
            />
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="animate-in slide-in-from-right-4">
          <h3 className="text-xl font-semibold mb-4">Business & Foreign Assets</h3>
          <div className="space-y-4">
            <CheckboxItem 
              label="Other Business or Professional Income" 
              checked={answers.business} 
              onChange={() => handleToggle('business')} 
            />
            <CheckboxItem 
              label="Foreign Assets or Foreign Income" 
              checked={answers.foreign} 
              onChange={() => handleToggle('foreign')} 
            />
          </div>
        </div>
      )}

      {step === 4 && recommendation && (
        <div className="animate-in zoom-in-95 duration-300 text-center py-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/40 text-green-600 rounded-full mb-6">
            <CheckCircle size={40} />
          </div>
          <h3 className="text-3xl font-extrabold mb-2">Recommended: {recommendation.form}</h3>
          <p className="text-slate-500 mb-8 max-w-lg mx-auto">Based on your inputs, this is the most appropriate form for your tax filing.</p>
          
          <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-lg text-left inline-block w-full max-w-lg border border-slate-200 dark:border-slate-700">
            <h4 className="font-semibold mb-3 flex items-center text-slate-700 dark:text-slate-300">
              <AlertCircle size={18} className="mr-2" /> Reasons for selection:
            </h4>
            <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-400">
              {recommendation.reasons.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
      
      <div className="mt-8 flex justify-between">
        <button 
          onClick={() => step > 1 ? setStep(step - 1) : navigate('/')}
          className={`px-6 py-2 border border-slate-300 dark:border-slate-600 rounded-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-700 ${step === 4 ? 'hidden' : ''}`}
        >
          {step === 1 ? 'Cancel' : 'Back'}
        </button>
        
        {step < 3 && (
          <button 
            onClick={() => setStep(step + 1)}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors ml-auto"
          >
            Next
          </button>
        )}

        {step === 3 && (
          <button 
            onClick={getRecommendation}
            disabled={loading}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center ml-auto"
          >
            {loading && <Loader2 size={18} className="animate-spin mr-2" />}
            Get Recommendation
          </button>
        )}

        {step === 4 && (
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-lg transition-colors shadow-md hover:shadow-lg"
          >
            Continue to Filing Workspace
          </button>
        )}
      </div>
    </div>
  );
}

function CheckboxItem({ label, checked, onChange }: { label: string, checked: boolean, onChange: () => void }) {
  return (
    <label className={`flex items-center space-x-4 p-4 border rounded-xl cursor-pointer transition-all ${checked ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50'}`}>
      <input type="checkbox" checked={checked} onChange={onChange} className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500" />
      <span className={`font-medium ${checked ? 'text-blue-700 dark:text-blue-400' : ''}`}>{label}</span>
    </label>
  );
}
