import React from 'react';

const ComingSoon = ({ feature = "This feature" }) => {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-green-50 flex pt-20 justify-center p-6">
      <div className="text-center max-w-2xl">
        <div className="mb-6">
          <div className="w-24 h-24 mx-auto rounded-full bg-linear-to-br from-green-600 to-emerald-500 flex items-center justify-center text-white text-5xl shadow-2xl">
            🚧
          </div>
        </div>
        <h1 className="text-3xl font-bold text-green-700 mb-4">Coming Soon</h1>
        <p className="text-lg text-gray-600 mb-2">
          {feature} is under development
        </p>
        <p className="text-sm text-gray-500 mb-8">
          We're working hard to bring you this feature. Stay tuned for updates!
        </p>
        <div className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-md border border-gray-200">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-sm font-medium text-gray-700">In Progress</span>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
