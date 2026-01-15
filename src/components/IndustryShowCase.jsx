import React from 'react';
import { ArrowRight } from 'lucide-react';

const IndustryShowcase = () => {
  const industries = [
    {
      badge: "Sports, Media, Entertainment",
      title: "Increase Fan Engagement",
      desc: "through real-time fan interactions with chat, notifications, alerts, and more",
      img: "https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2F398b9a3037bc4e9d97807196fff91dc6/?quality=80&width=750"
    },
    {
      badge: "Digital Health",
      title: "Enhance patient care",
      desc: "with user status, full-featured chat and push notifications, all with HIPAA compliance",
      img: "https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2F878a3b9677ed4373ac422cb7749f8a8b/?quality=80&width=750"
    },
    {
      badge: "Digital Commerce",
      title: "Elevate buyer experiences",
      desc: "with instant user status, chat, and automated push notifications",
      img: "https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2F1b70097ddce5434da2f6b81e3d08441c/?quality=80&width=750"
    },
    {
      badge: "Gaming",
      title: "Improve retention and engagement",
      desc: "through in-game updates, chat and all types of player interactions",
      img: "https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2Fb39574bee6f14a88b3e380761b20c4bb/?quality=80&width=750"
    },
    {
      badge: "E-Learning",
      title: "Boost customer delight",
      desc: "through real-time user collaboration and server notifications and events",
      img: "https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2Fe0c8f914d5e34ba2a6d39149fe1c34eb/?quality=80&width=750" // Example placeholder
    },
    {
      badge: "Transportation",
      title: "Optimize driver logistics",
      desc: "for trucking telemetry, driver communication, and process improvement",
      img: "https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2Fbddae40ac331428ea09c62124218b5e9/?quality=80&width=750" // Example placeholder
    }
  ];

  return (
    
    <section className="w-full pt-20 pb-32 bg-white rounded-b-[60px] md:rounded-b-[100px]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        
        <h2 className="text-center text-[30px] md:text-[32px] lg:text-[44px] font-[900] text-[#040E28] leading-tight mb-20 w-full max-w-none mx-auto tracking-tight">
          Powering global real-time interactive experiences in 40+ Industries
        </h2>

        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((card, index) => (
            <div key={index} className="flex flex-col bg-white border border-gray-100 rounded-[32px] overflow-hidden hover:shadow-2xl transition-all duration-500 group">
              
              
              <div className="relative h-[240px] overflow-hidden">
                <img 
                  src={card.img} 
                  alt={card.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg text-[13px] font-bold text-gray-800 shadow-sm">
                  {card.badge}
                </div>
              </div>

              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-[24px] font-[600] text-[#4b5161] mb-4 leading-tight">
                  {card.title}
                </h3>
                <p className="text-gray-600 text-[16px] leading-relaxed mb-10 flex-grow">
                  {card.desc}
                </p>
                
                
                <button className="flex items-center gap-2 font-medium text-[#1c2b53] hover:text-[#CF202E] transition-colors cursor-pointer group/link">
                  Read their story 
                  <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        
        <div className="mt-20 flex justify-center">
          <button className="bg-[#CF202E] text-white px-10 py-4 rounded-[6px] font-bold text-[16px] hover:bg-[#a51a25] transition-all shadow-lg cursor-pointer">
            Discover more
          </button>
        </div>

      </div>
    </section>
  );
};

export default IndustryShowcase;