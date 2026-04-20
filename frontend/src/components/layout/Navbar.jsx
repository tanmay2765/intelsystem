import React from 'react';
import { Layers } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center px-6 sticky top-0 z-30">
      <div className="flex items-center gap-2">
        <div className="bg-indigo-600 p-1.5 rounded-lg">
          <Layers className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-600">
          Intelligence Platform
        </span>
      </div>
      
      <div className="ml-auto flex items-center gap-4">
        <div className="hidden sm:flex flex-col items-end mr-2">
          <span className="text-sm font-medium text-gray-900">Admin User</span>
          <span className="text-xs text-gray-500">Analyst</span>
        </div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-blue-200 border-2 border-white shadow-sm flex items-center justify-center flex-shrink-0 cursor-pointer overflow-hidden">
          <img src="https://ui-avatars.com/api/?name=Admin+User&background=6366f1&color=fff" alt="Avatar" className="w-full h-full object-cover" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
