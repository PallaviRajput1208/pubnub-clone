import React from 'react';
import { Check, ArrowRight, Headset } from 'lucide-react'; // Headset icon optionally added

const ActionSection = () => {
  const points = [
    "Always free for up to 200 MAUs",
    "No Credit Card Required",
    "Every PubNub SDK available",
    "Complete Feature Access to 100+ Integrations"
  ];

  return (
    <section className="w-full bg-[#001143] pt-10 font-nunito">
      
      <div className="bg-white rounded-t-[60px] md:rounded-t-[100px] pt-20 pb-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            
            <div className="bg-[#f4f7f9] rounded-[40px] p-10 md:p-16 flex flex-col justify-between">
              <div>
                <h2 className="text-[48px] md:text-[64px] font-[600] text-[#040E28] mb-4 leading-tight">
                  Start building
                </h2>
                <p className="text-[18px] md:text-[22px] font-bold text-[#040E28] mb-10">
                  Get started building real-time apps now!
                </p>
                
                <ul className="space-y-5">
                  {points.map((point, index) => (
                    <li key={index} className="flex items-center gap-3 text-[17px] text-[#040E28] font-medium">
                      <Check size={20} className="text-[#CF202E] stroke-[4px]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12">
                <button className="flex items-center gap-2 font-medium text-[#CF202E] text-[18px] hover:gap-4 transition-all cursor-pointer group">
                  Learn more <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            
            <div className="flex flex-col gap-8">
              
              
              <div className="bg-white border border-gray-100 rounded-[40px] shadow-sm p-10 md:p-12 flex flex-col justify-center relative overflow-hidden">
                
                <Headset size={120} className="absolute right-[-20px] top-[-20px] text-gray-50 -rotate-12" />
                
                <div className="relative z-10">
                    <h2 className="text-[36px] md:text-[42px] font-[600] text-[#040E28] mb-4 leading-tight">
                        Talk to an expert
                    </h2>
                    <p className="text-gray-600 text-[17px] leading-relaxed mb-8 max-w-[450px]">
                        Let us share with you industry best practices and how we can help you accelerate your real-time application and growth.
                    </p>
                    <button className="w-fit bg-[#CF202E] text-white px-9 py-4 rounded-lg font-medium text-[16px] hover:bg-[#a51a25] transition-all cursor-pointer shadow-md">
                        Contact us
                    </button>
                </div>
              </div>

              
              <div className="bg-[#f4f7f9] rounded-[40px] p-10 md:p-12 flex flex-col justify-center">
                <h2 className="text-[36px] md:text-[42px] font-[600] text-[#040E28] mb-4">
                  See our pricing
                </h2>
                <p className="text-gray-600 text-[17px] leading-relaxed mb-8 max-w-[500px]">
                  Almost limitless pricing options from simple pay-as-you-go to custom models to best match your business needs.
                </p>
                <button className="flex items-center gap-2 font-medium text-[#CF202E] text-[18px] hover:gap-4 transition-all cursor-pointer group">
                  Learn more <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ActionSection;