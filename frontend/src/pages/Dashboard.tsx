import DocumentImport from '../components/DocumentImport';
import PersonalInfo from '../components/PersonalInfo';

export default function Dashboard() {
  return (
    <div className="mt-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Filing Workspace</h1>
          <p className="text-slate-500">Assessment Year 2026-27 | Financial Year 2025-26</p>
        </div>
        <div className="bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 px-4 py-2 rounded-lg font-semibold flex items-center">
          <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
          ITR-2 Recommended
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <PersonalInfo />
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
            <h2 className="text-xl font-bold mb-4">Income Sources</h2>
            <div className="space-y-3">
              {['Salary & Pension', 'House Property', 'Capital Gains', 'Other Sources'].map(item => (
                <div key={item} className="flex justify-between items-center p-4 rounded-lg border border-slate-100 dark:border-slate-700/50 bg-slate-50 dark:bg-slate-900/50">
                  <span className="font-medium">{item}</span>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-semibold">Review</button>
                </div>
              ))}
            </div>
          </div>
          <DocumentImport />
        </div>
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
            <h2 className="text-lg font-bold mb-4">Progress</h2>
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 mb-2">
              <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '25%' }}></div>
            </div>
            <p className="text-sm text-slate-500">25% completed</p>
          </div>
        </div>
      </div>
    </div>
  );
}
