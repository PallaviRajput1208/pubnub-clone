import React from 'react';
import { motion } from 'framer-motion';

const StateSection = () => {
  const stats = [
    {
      number: "#1",
      title: "World's Largest Event-Driven Network",
      desc: "Globally-distributed edge messaging for IoT, Mobile, Server, Web",
      numColor: "text-[#CF202E]",
    },
    {
      number: "< 30ms",
      title: "Latency with global delivery and unlimited concurrency",
      desc: "Real-time performance with no infrastructure to manage",
      numColor: "text-white",
    },
    {
      number: "2K +",
      title: "Customers, 800M Devices, 3T Transactions/Month",
      desc: "Supporting the world's most demanding applications",
      numColor: "#CF202E", },
    {
      number: "99.999%",
      title: "Best in class SLA and compliance: SOC2, HIPPA",
      desc: "Enterprise-grade reliability built into every connection",
      numColor: "text-blue-400",
    },
    {
      number: "15+",
      title: "Points of Presence (PoPs) Worldwide",
      desc: "Edge computing power located close to your users",
      numColor: "text-white",
    }
  ];

  return (
    <section className="w-full py-20 bg-[#001143] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
          
          
          <div className="lg:sticky lg:top-40 lg:w-[40%]">
            <h2 className="text-[42px] md:text-[56px] lg:text-[64px] font-[900] text-white leading-[1.1] tracking-tight">
              PubNub <br /> by the Numbers
            </h2>
          </div>

          
          <div className="w-full lg:w-[60%] space-y-4"> 
            {stats.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ duration: 0.5 }}
                
                
                className="py-5 px-8 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-[20px] flex flex-col md:flex-row items-start md:items-center gap-6 hover:border-[rgba(255,255,255,0.2)] transition-all"
              >
                
                <div className={`text-[32px] md:text-[42px] font-[900] ${item.numColor === "#CF202E" ? 'text-[#CF202E]' : item.numColor} leading-none md:min-w-[150px]`}>
                  {item.number}
                </div>

                
                <div className="space-y-1">
                  <h3 className="text-[17px] md:text-[19px] font-[800] text-white leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-blue-100/50 text-[14px] leading-relaxed max-w-[400px]">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default StateSection;