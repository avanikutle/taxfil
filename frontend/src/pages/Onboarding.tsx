import { Link } from 'react-router-dom';
import { ArrowRight, FileCheck2 } from 'lucide-react';

export default function Onboarding() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-700">
      <div className="mb-8 p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400">
        <FileCheck2 size={64} />
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
        Filing your <span className="text-blue-600 dark:text-blue-400">Taxes</span> has never been easier.
      </h1>
      <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mb-12">
        A premium, secure, and accurate web application for Indian personal income tax preparation. Let's determine the correct ITR form for Assessment Year 2026-27.
      </p>

      <div className="flex flex-col sm:flex-row gap-6 w-full max-w-xl justify-center">
        <Link to="/wizard" className="group relative flex-1 flex flex-col items-center p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:border-blue-500 transition-all">
          <div className="text-xl font-semibold mb-2">Find my ITR Form</div>
          <div className="text-sm text-slate-500 mb-6">Answer a few simple questions to find the right form.</div>
          <div className="flex items-center text-blue-600 font-medium group-hover:translate-x-1 transition-transform">
            Start Wizard <ArrowRight size={18} className="ml-2" />
          </div>
        </Link>

        <Link to="/dashboard" className="group relative flex-1 flex flex-col items-center p-8 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
          <div className="text-xl font-semibold mb-2">I know my form</div>
          <div className="text-sm text-slate-500 mb-6">Skip the wizard and go directly to the filing workspace.</div>
          <div className="flex items-center font-medium group-hover:translate-x-1 transition-transform">
            Go to Workspace <ArrowRight size={18} className="ml-2" />
          </div>
        </Link>
      </div>
    </div>
  );
}
