import React from 'react';

function Loading() {
  return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-accent"></div>
    </div>
  );
}

export default Loading;
