import React from 'react';

const ComingSoon = ({ feature = "This feature" }) => {
  return (
    <div className="min-h-full bg-linear-to-br from-slate-50 via-white to-green-50 flex items-center justify-center px-4 sm:px-6 py-10 sm:py-16">
      <div className="text-center max-w-2xl w-full">
       
        <h1 className="text-2xl sm:text-3xl font-bold text-green-700 mb-3 sm:mb-4">
          Coming Soon
        </h1>
        <p className="text-base sm:text-lg text-gray-600 mb-2 break-words">
          {feature} is under development
        </p>
        <p className="text-xs sm:text-sm text-gray-500 mb-6 sm:mb-8">
          We're working hard to bring you this feature. Stay tuned for updates!
        </p>
       
      </div>
    </div>
  );
};

export default ComingSoon;