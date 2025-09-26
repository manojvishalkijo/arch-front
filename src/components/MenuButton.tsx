import React from 'react';

interface MenuButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

const MenuButton: React.FC<MenuButtonProps> = ({ isOpen, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-8 right-8 z-40 w-16 h-16 bg-white rounded-full flex flex-col items-center justify-center hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl group"
      aria-label="Toggle menu"
    >
      <div className="relative w-6 h-4 flex flex-col justify-between">
        {/* Top line */}
        <span
          className={`block h-0.5 bg-black transition-all duration-300 ease-in-out ${
            isOpen
              ? 'rotate-45 translate-y-1.5 w-6'
              : 'w-6 group-hover:w-7'
          }`}
        />
        
        {/* Middle line */}
        <span
          className={`block h-0.5 bg-black transition-all duration-300 ease-in-out ${
            isOpen
              ? 'opacity-0'
              : 'w-4 group-hover:w-6'
          }`}
        />
        
        {/* Bottom line */}
        <span
          className={`block h-0.5 bg-black transition-all duration-300 ease-in-out ${
            isOpen
              ? '-rotate-45 -translate-y-1.5 w-6'
              : 'w-5 group-hover:w-7'
          }`}
        />
      </div>
    </button>
  );
};

export default MenuButton;