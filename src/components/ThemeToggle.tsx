import React, { useEffect, useState } from 'react';
import { DarkModeSwitch } from 'react-toggle-dark-mode';

const ThemeToggle: React.FC = () => {
  // Initialize with system preference or default to dark mode
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return true; // Default to dark mode
  });

  useEffect(() => {
    const html = document.documentElement;
    
    if (isDarkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = (checked: boolean): void => {
    setIsDarkMode(checked);
  };

  return (
    <div className="relative group">
      {/* Background glow effect */}
      <div className="absolute -inset-2 bg-gradient-to-r from-red-600 to-black rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300 blur"></div>
      
      {/* Toggle container */}
      <div className="relative bg-gradient-to-r from-gray-800 to-black p-3 rounded-full shadow-lg border border-red-900/50 transition-all duration-300 hover:shadow-xl group-hover:scale-105">
        <DarkModeSwitch
          checked={isDarkMode}
          onChange={toggleDarkMode}
          size={24}
          moonColor="#ef4444" // Red color for moon
          sunColor="#dc2626" // Darker red color for sun
          className="transition-transform duration-300 hover:scale-110"
        />
      </div>
      
      {/* Tooltip */}
      <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-1 bg-gradient-to-r from-gray-900 to-black border border-red-900/50 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
        {isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900"></div>
      </div>
    </div>
  );
};

export default ThemeToggle;