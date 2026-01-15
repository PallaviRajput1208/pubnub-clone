import { Menu, Search, X, ChevronDown } from "lucide-react"; 
import React, { useState } from "react"; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-[100] bg-white border-b border-gray-100 py-4 font-nunito">
      <div className="max-w-7xl mx-auto px-4 lg:px-10 flex justify-between items-center">
        
        <div className="flex items-center gap-10">
          <div className="cursor-pointer">
            <img 
                src="https://www.pubnub.com/pubnub_logo.png" 
                alt="PubNub Logo" 
                className="w-[110px] h-auto"
              />
          </div>

          <div className="hidden lg:flex items-center space-x-7 text-[15px] text-[#040E28] font-medium">
            <div className="flex items-center cursor-pointer hover:text-[#CF202E] transition-colors">Platform <ChevronDown size={14} className="ml-1 opacity-60" /></div>
            <div className="flex items-center cursor-pointer hover:text-[#CF202E] transition-colors">Solutions <ChevronDown size={14} className="ml-1 opacity-60" /></div>
            <div className="cursor-pointer hover:text-[#CF202E] transition-colors">Pricing</div>
            <div className="flex items-center cursor-pointer hover:text-[#CF202E] transition-colors">Developers <ChevronDown size={14} className="ml-1 opacity-60" /></div>
            <div className="cursor-pointer hover:text-[#CF202E] transition-colors">Resources</div>
          </div>
        </div>

        <div className="hidden lg:flex items-center space-x-3">
          <button className="p-2 text-[#040E28] hover:text-[#CF202E] transition-colors cursor-pointer mr-1">
            <Search size={20} strokeWidth={2} />
          </button>
          
          <button className="bg-[#CF202E] text-white px-5 py-2.5 rounded-[4px] font-bold text-[13px] hover:bg-[#911722] transition-all cursor-pointer shadow-sm">
            Contact Sales
          </button>
          
          <button className="bg-[#f0f9ff] text-[#040E28] px-5 py-2.5 rounded-[4px] font-bold text-[13px] border border-transparent hover:border-[#bfdbfe] transition-all cursor-pointer">
            Try for free
          </button>

          <button className="bg-[#f0f9ff] text-[#040E28] px-5 py-2.5 rounded-[4px] font-bold text-[13px] border border-transparent hover:border-[#bfdbfe] transition-all cursor-pointer">
            Login
          </button>
        </div>

        <div className="lg:hidden flex items-center gap-4 z-[260]">
          <Search size={24} className="text-[#040E28] cursor-pointer" />
          <button onClick={() => setIsOpen(!isOpen)} className="text-[#040E28] cursor-pointer">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/30 z-[240] lg:hidden backdrop-blur-[2px]" 
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <div className={`fixed top-0 right-0 h-screen w-[75%] max-w-[320px] bg-white z-[250] flex flex-col pt-24 shadow-2xl transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} lg:hidden`}>
        <div className="flex flex-col text-[16px] text-[#040E28] font-medium">
          <div className="px-8 py-5 border-b border-gray-100 flex justify-between items-center active:bg-gray-50">Platform <ChevronDown size={16} className="opacity-50"/></div>
          <div className="px-8 py-5 border-b border-gray-100 flex justify-between items-center active:bg-gray-50">Solutions <ChevronDown size={16} className="opacity-50"/></div>
          <div className="px-8 py-5 border-b border-gray-100 active:bg-gray-50">Pricing</div>
          <div className="px-8 py-5 border-b border-gray-100 flex justify-between items-center active:bg-gray-50">Developers <ChevronDown size={16} className="opacity-50"/></div>
          <div className="px-8 py-5 border-b border-gray-100 active:bg-gray-50">Resources</div>
        </div>

        <div className="mt-auto p-8 space-y-4 bg-gray-50/50">
          <button className="w-full bg-[#CF202E] text-white py-4 rounded-md font-bold text-[15px] shadow-md">
            Contact Sales
          </button>
          <button className="w-full bg-[#f0f9ff] text-[#040E28] py-4 rounded-md font-bold text-[15px] border border-[#bfdbfe]">
            Try for free
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;