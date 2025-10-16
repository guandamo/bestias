import React from 'react';
import { ShoppingCart, Menu, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Header = ({ onMenuClick }) => {
  const { cart, user, setCurrentView } = useApp();

  return (
    <header className="bg-black text-yellow-400 p-4 sticky top-0 z-40 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <button onClick={onMenuClick} className="hover:text-yellow-300">
          <Menu size={28} />
        </button>
        
        <h1 
          className="text-3xl font-bold cursor-pointer" 
          onClick={() => setCurrentView('home')}
        >
          BESTIAS
        </h1>

        <div className="flex items-center gap-4">
          {!user ? (
            <button 
              onClick={() => setCurrentView('login')} 
              className="hover:text-yellow-300"
            >
              <User size={28} />
            </button>
          ) : user.role === 'admin' && (
            <button 
              onClick={() => setCurrentView('admin')}
              className="text-sm bg-yellow-400 text-black px-3 py-1 rounded hover:bg-yellow-300"
            >
              Admin
            </button>
          )}
          <button 
            onClick={() => setCurrentView('cart')} 
            className="relative hover:text-yellow-300"
          >
            <ShoppingCart size={28} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-black rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;