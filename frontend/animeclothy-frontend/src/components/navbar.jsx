import React,{useState} from 'react'
import { Search, ShoppingBag,Menu,X } from 'lucide-react'
import { useNavigate } from 'react-router-dom';

const navbar = () => {
    const [cartCount, setcartCount] = useState(0);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const addToCart = () => setCartCount((prev) => prev + 1);

    const navigate = useNavigate();
  return (
    <div>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/85  border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <a href="#" className="text-2xl font-black tracking-tight text-slate-900">
                AnimeClothy<span className="text-indigo-600">.</span>
              </a>
              <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
                <a onClick={()=>navigate('/')} className="hover:text-indigo-600 transition">Home</a>
                <a href="#" className="hover:text-indigo-600 transition">Shop All</a>
                <a href="#" className="hover:text-indigo-600 transition">Oversized</a>
                <a href="#" className="hover:text-indigo-600 transition">Graphics</a>
                <a href="#" className="hover:text-indigo-600 transition">Sale</a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden sm:block">
                <input
                  type="text"
                  placeholder="Search tees..."
                  className="w-48 lg:w-64 pl-9 pr-4 py-1.5 text-sm rounded-full bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              </div>

              <button onClick={()=>navigate('/cart')} className="relative p-2 text-slate-700 hover:text-indigo-600 transition">
                <ShoppingBag  className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 bg-indigo-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                className="md:hidden p-2 text-slate-700"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-3 font-medium">
            <a onClick={()=>navigate('/')} className="block text-slate-700 hover:text-indigo-600">Home</a>
            <a href="#" className="block text-slate-700 hover:text-indigo-600">Shop All</a>
            <a href="#" className="block text-slate-700 hover:text-indigo-600">Oversized</a>
            <a href="#" className="block text-slate-700 hover:text-indigo-600">Graphics</a>
            <a href="#" className="block text-slate-700 hover:text-indigo-600">Sale</a>
          </div>
        )}
      </nav>
    </div>
  )
}

export default navbar
