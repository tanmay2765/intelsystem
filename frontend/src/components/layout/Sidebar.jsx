import React from 'react';
import { NavLink } from 'react-router-dom';
import { Map, Zap } from 'lucide-react';

const Sidebar = () => {
  const getNavClass = ({ isActive }) => 
    `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group font-medium ${
      isActive 
        ? 'bg-indigo-50 text-indigo-700' 
        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
    }`;

  const getIconClass = (isActive) => 
    `w-5 h-5 transition-colors ${
      isActive ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'
    }`;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col h-full sticky top-16" style={{ height: 'calc(100vh - 4rem)' }}>
      <div className="p-4 py-6 flex-1 flex flex-col gap-2">
        <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Main Menu</p>
        
        <NavLink to="/" className={getNavClass}>
          {({ isActive }) => (
            <>
              <Map className={getIconClass(isActive)} />
              <span>Dashboard</span>
            </>
          )}
        </NavLink>
        
        <NavLink to="/prediction" className={getNavClass}>
           {({ isActive }) => (
            <>
              <Zap className={getIconClass(isActive)} />
              <span>Prediction</span>
            </>
          )}
        </NavLink>
      </div>

      <div className="p-4 border-t border-gray-100">
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
          <p className="text-sm font-medium text-gray-900">Need Help?</p>
          <p className="text-xs text-gray-500 mt-1 mb-3">Check the documentation for API info.</p>
          <button className="w-full text-xs font-medium text-indigo-600 bg-indigo-50 px-3 py-2 rounded-lg hover:bg-indigo-100 transition-colors">View Docs</button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
