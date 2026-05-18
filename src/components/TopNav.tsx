import { Menu, ShoppingCart, User, Search } from 'lucide-react';
import { useRef } from 'react';

export function TopNav() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <div ref={container} className="w-full h-16 px-6 sm:px-8 flex items-center justify-between z-20 relative nav-container">
      {/* Left: Wordmark */}
      <div className="flex-1 flex items-center">
        <span className="font-ui font-bold tracking-wider text-2xl uppercase">ETRO</span>
      </div>
        
      {/* Center: Links - hidden on small screens */}
      <div className="hidden lg:flex items-center justify-center gap-8">
        <a href="#" className="text-sm font-medium text-ink hover:text-gray-500 transition-colors uppercase tracking-wider nav-item">Men</a>
        <a href="#" className="text-sm font-medium text-ink hover:text-gray-500 transition-colors uppercase tracking-wider nav-item">Women</a>
        <a href="#" className="text-sm font-medium text-ink hover:text-gray-500 transition-colors uppercase tracking-wider nav-item">Collections</a>
        <a href="#" className="text-sm font-medium text-ink hover:text-gray-500 transition-colors uppercase tracking-wider nav-item">Sale</a>
      </div>

      {/* Right: Actions */}
      <div className="flex-1 flex justify-end items-center gap-6">
        <button className="text-ink hover:text-gray-600 transition-colors nav-item hidden sm:block">
          <Search className="w-5 h-5" />
        </button>
        <button className="text-ink hover:text-gray-600 transition-colors nav-item hidden sm:block">
          <User className="w-5 h-5" />
        </button>
        <button className="text-ink hover:text-gray-600 transition-colors nav-item relative">
          <ShoppingCart className="w-5 h-5" />
          <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
            2
          </span>
        </button>
        <button className="text-ink hover:text-gray-600 transition-colors lg:hidden nav-item ml-2">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
