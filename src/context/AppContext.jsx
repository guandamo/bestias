import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState([
    { id: 1, name: 'Remera Basica', category: 'remeras', price: 15000, color: 'Negro', size: 'M', image: 'https://via.placeholder.com/300x400/000000/FFFF00?text=Remera' },
    { id: 2, name: 'Pantalon Cargo', category: 'pantalones', price: 35000, color: 'Negro', size: 'L', image: 'https://via.placeholder.com/300x400/000000/FFFF00?text=Pantalon' },
    { id: 3, name: 'Buzo Oversize', category: 'buzos', price: 28000, color: 'Amarillo', size: 'XL', image: 'https://via.placeholder.com/300x400/FFFF00/000000?text=Buzo' },
    { id: 4, name: 'Campera Bomber', category: 'camperas', price: 45000, color: 'Negro', size: 'M', image: 'https://via.placeholder.com/300x400/000000/FFFF00?text=Campera' },
    { id: 5, name: 'Remera Estampada', category: 'remeras', price: 18000, color: 'Amarillo', size: 'S', image: 'https://via.placeholder.com/300x400/FFFF00/000000?text=Remera' },
    { id: 6, name: 'Pantalon Jogger', category: 'pantalones', price: 32000, color: 'Negro', size: 'M', image: 'https://via.placeholder.com/300x400/000000/FFFF00?text=Jogger' }
  ]);

  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterSize, setFilterSize] = useState('');
  const [filterColor, setFilterColor] = useState('');

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id ? {...item, quantity: item.quantity + 1} : item
      ));
    } else {
      setCart([...cart, {...product, quantity: 1}]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item => 
        item.id === productId ? {...item, quantity: newQuantity} : item
      ));
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const addProduct = (newProduct) => {
    const productImage = newProduct.image || 'https://via.placeholder.com/300x400/000000/FFFF00?text=Producto';
    setProducts([...products, {
      ...newProduct,
      id: Date.now(),
      price: parseFloat(newProduct.price),
      image: productImage
    }]);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const updateProduct = (updatedProduct) => {
    setProducts(products.map(p => 
      p.id === updatedProduct.id ? updatedProduct : p
    ));
  };

  const getFilteredProducts = () => {
    return products.filter(p => {
      const matchCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const matchType = !filterType || p.category === filterType;
      const matchSize = !filterSize || p.size === filterSize;
      const matchColor = !filterColor || p.color === filterColor;
      const matchSearch = !searchTerm || p.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCategory && matchType && matchSize && matchColor && matchSearch;
    });
  };

  const value = {
    products,
    cart,
    user,
    setUser,
    currentView,
    setCurrentView,
    selectedCategory,
    setSelectedCategory,
    searchTerm,
    setSearchTerm,
    filterType,
    setFilterType,
    filterSize,
    setFilterSize,
    filterColor,
    setFilterColor,
    addToCart,
    removeFromCart,
    updateQuantity,
    getTotalPrice,
    addProduct,
    deleteProduct,
    updateProduct,
    getFilteredProducts
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp debe usarse dentro de AppProvider');
  }
  return context;
};