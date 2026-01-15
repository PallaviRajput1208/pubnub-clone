import React from 'react';
import { ArrowRight } from 'lucide-react';

const Infobox = () => {
  const data = [
    {
      title: "Unleash creativity",
      desc: "Focus on value creation leveraging real-time APIs, SDKs and software to accelerate development and management while retaining control and flexibility.",
      link: "Read the Docs"
    },
    {
      title: "Scale infinitely",
      desc: "Scalable infrastructure that provides flexible options to reach millions of concurrent users and devices safely, securely, and with no additional fees.",
      link: "Explore the platform"
    },
    {
      title: "Surpass your KPIs",
      desc: "Increase engagement and retention with real-time data analysis and automated decisioning for continuous optimization.",
      link: "Discover Illuminate"
    }
  ];

  return (
    <section className="w-full py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        
        <div className="bg-white border border-blue-50 rounded-[32px] p-8 md:p-16 shadow-[0_10px_50px_rgba(0,17,67,0.05)]">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {data.map((item, index) => (
              <div key={index} className="flex flex-col space-y-6">
                
                <h3 className="text-[24px] md:text-[28px] font-[500] text-[#222a3f] leading-tight">
                  {item.title}
                </h3>

                
                <p className="text-gray-600 text-[16px] leading-relaxed">
                  {item.desc}
                </p>

                
                <div className="pt-2">
                  <button className="flex items-center gap-2 font-medium text-[#040E28] hover:text-[#CF202E] transition-colors cursor-pointer group">
                    {item.link} 
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Infobox;