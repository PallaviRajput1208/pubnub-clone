import React from 'react';
import { ArrowRight } from 'lucide-react';

const ProductGrid = () => {
  const products = [
    
    {
      title: "In-App Messaging",
      desc: "In-app messaging combines Pub/Sub with persistence, file sharing, functions, and 3rd party integrations.",
      img: "https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2F9b09be0a67be460b924933381c26b4e5/?quality=80",
      span: "lg:col-span-2", 
      imgPos: "top"
    },
    {
      title: "Presence",
      desc: "Real-time awareness to seamlessly monitor and manage user activity & engagement.",
      img:"https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2F7bdce133aa764747bd852325c8d9bbfd/?quality=80",
      span: "lg:col-span-1", 
      imgPos:"bottom",
    },

    
    {
      title: "PubNub Chat",
      desc: "Chat development is simplified with SDKs, UI Templates, & moderation tools.",
      img: "https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2Fd22b175d9e6f49ba8fcfaf3ddc960f9b/?quality=80",
      span: "lg:col-span-1", 
      imgPos: "bottom"
    },
    {
      title: "Live Analytics and Decisioning",
      desc: "PubNub Illuminate enables real-time analytics, decisioning, and automation with no-code tools.",
      img: "https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2F01a2bf027ce04eb3905bb7cfdd4a7085/?quality=80",
      span: "lg:col-span-2", 
      imgPos: "top"
    },

    
    {
      title: "Live Data Sync",
      desc: "Ensure real-time consistency by syncing critical app data across users and devices.",
      img: "https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2F4c5b6de464a04628aca63040dac33fae/?quality=80",
      span: "lg:col-span-2", 
      imgPos: "top"
    },
    {
      title: "Mobile Push Notifications",
      desc: "Mobile Push Notifications deliver immediate updates using APNS & FCM.",
      img: "https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2F98e02e894e884915a44a533e884ae514/?quality=80",
      span: "lg:col-span-1",
      imgPos: "bottom"
    }
  ];

  return (
    <section className="w-full py-24 bg-[#001143]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {products.map((item, index) => (
            <div 
              key={index} 
              className={`${item.span} flex flex-col bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-[32px] overflow-hidden hover:border-[rgba(255,255,255,0.25)] transition-all duration-500 group shadow-xl`}
            >
              
              
              {item.imgPos === "top" && item.img && (
                <div className="p-8 pb-0">
                  <img src={item.img} alt="" className="w-full h-auto rounded-t-2xl opacity-80 group-hover:opacity-100 transition-opacity" />
                </div>
              )}

              
              <div className="p-10 flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-[26px] font-[500] text-white mb-4">{item.title}</h3>
                  <p className="text-white text-[16px] leading-relaxed mb-8">
                    {item.desc}
                  </p>
                  <button className="flex items-center gap-2 font-bold text-white hover:text-blue-400 transition-colors group/btn cursor-pointer">
                    Learn more 
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

                
                {item.isPresence && (
                  <div className="mt-10 space-y-4">
                    <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                      <div className="w-10 h-10 rounded-full bg-slate-500"></div>
                      <div>
                        <p className="text-white text-sm font-bold">Darryn</p>
                        <p className="text-gray-400 text-xs">darryn@mail.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                      <div className="w-10 h-10 rounded-full bg-slate-400"></div>
                      <div>
                        <p className="text-white text-sm font-bold">Alex</p>
                        <p className="text-gray-400 text-xs">alex@mail.com</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

               
              {item.imgPos === "bottom" && item.img && (
                <div className="px-8 pb-8 mt-auto">
                  <img src={item.img} alt="" className="w-full h-auto rounded-xl opacity-80 group-hover:opacity-100 transition-opacity" />
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProductGrid;