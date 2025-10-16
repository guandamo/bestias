import React from 'react';
import { X, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Sidebar = ({ isOpen, onClose }) => {
  const { user, setUser, setSelectedCategory, setCurrentView } = useApp();

  const categories = [
    { id: 'pantalones', name: 'Pantalones' },
    { id: 'remeras', name: 'Remeras' },
    { id: 'buzos', name: 'Buzos' },
    { id: 'camperas', name: 'Camperas' }
  ];

  const handleLogout = () => {
    setUser(null);
    setCurrentView('home');
  };

  return (
    <>
      <div className={`fixed top-0 left-0 h-full w-64 bg-black text-yellow-400 transform transition-transform duration-300 z-50 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-4">
          <button onClick={onClose} className="mb-4 text-yellow-400">
            <X size={24} />
          </button>
          
          <div className="mb-6">
            <h3 className="text-xl font-bold mb-3 border-b border-yellow-400 pb-2">CATEGORIAS</h3>
            <button 
              onClick={() => { setSelectedCategory('all'); setCurrentView('home'); onClose(); }}
              className="block w-full text-left py-2 hover:bg-yellow-400 hover:text-black px-2 rounded"
            >
              Todas
            </button>
            {categories.map(cat => (
              <button 
                key={cat.id}
                onClick={() => { setSelectedCategory(cat.id); setCurrentView('home'); onClose(); }}
                className="block w-full text-left py-2 hover:bg-yellow-400 hover:text-black px-2 rounded capitalize"
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="mb-6">
            <button 
              onClick={() => { setCurrentView('filter'); onClose(); }}
              className="w-full bg-yellow-400 text-black py-3 rounded font-bold hover:bg-yellow-300"
            >
              FILTRAR
            </button>
          </div>

          {!user ? (
            <div className="border-t border-yellow-400 pt-4">
              <button 
                onClick={() => { setCurrentView('login'); onClose(); }}
                className="w-full bg-yellow-400 text-black py-2 rounded font-bold hover:bg-yellow-300"
              >
                INICIAR SESION
              </button>
            </div>
          ) : (
            <div className="border-t border-yellow-400 pt-4">
              <p className="mb-2">Hola, {user.name}</p>
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm hover:bg-yellow-400 hover:text-black px-2 py-2 rounded w-full"
              >
                <LogOut size={16} /> Cerrar Sesion
              </button>
            </div>
          )}
        </div>
      </div>

      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}
    </>
  );
};

export default Sidebar;