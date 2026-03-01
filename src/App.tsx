import React, { useState } from 'react';
import { ShoppingCart } from './components/ShoppingCart';
import { ProductCard } from './components/ProductCard';
import { mockProducts } from './data/mockProducts';
import { useCart } from './hooks/useCart';
import { ShoppingCart as CartIcon, Store } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState<'products' | 'cart'>('products');
  const { getCartSummary } = useCart();
  const { itemCount } = getCartSummary();

  const handleViewCart = () => {
    setCurrentView('cart');
  };

  const handleContinueShopping = () => {
    setCurrentView('products');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="glass-effect border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Store className="w-8 h-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">TechStore</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setCurrentView('products')}
                className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
                  currentView === 'products'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Products
              </button>
              
              <button
                onClick={handleViewCart}
                className={`relative px-4 py-2 rounded-lg transition-colors duration-200 flex items-center space-x-2 ${
                  currentView === 'cart'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <CartIcon className="w-5 h-5" />
                <span>Cart</span>
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-bounce-subtle">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="py-8">
        {currentView === 'products' ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Featured Products
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Discover our curated selection of premium tech accessories
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mockProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        ) : (
          <ShoppingCart onContinueShopping={handleContinueShopping} />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2024 TechStore. Built with React and Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;