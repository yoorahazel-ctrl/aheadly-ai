import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white p-6">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-700 max-w-md text-center">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-4">
          Aheadly AI 🚀
        </h1>
        <p className="text-slate-400 mb-6">
          Tailwind CSS is successfully configured! Your proactive productivity companion environment is officially ready.
        </p>
        <button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-medium py-2.5 px-6 rounded-xl transition duration-200 shadow-lg shadow-cyan-500/20">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;