import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    
    <section className="w-full pt-32 lg:pt-48 pb-16 bg-[rgba(0,17,67,1)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          
          <div className="w-full lg:w-[90%] space-y-8 text-center md:text-left lg:text-left">
            
            <p className="text-[42px] md:text-[56px] lg:text-[50px] font-[800] text-white leading-[1.05] tracking-tight max-w-[980px] mx-auto lg:mx-0">
              The market leading platform for real-time interactive apps
            </p>

            
            <p className="text-[18px] md:text-[20px] text-white leading-relaxed max-w-[550px] mx-auto lg:mx-0">
              The PubNub promise:real-time innovation Effeciently and effectively build,manage and monetize engaging apps that captivate and delight users
            </p>

            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button className="w-full sm:w-auto bg-[rgba(0,17,67,1)] border-2 border-blue-300 text-white px-3 py-3 rounded-[4px] font-neutral text-[16px] transition-all cursor-pointer shadow-[0_0_25px_rgba(255,255,255,0.25)]">  
 
                Start building
              </button>
              
              <button className="w-full sm:w-auto   text-black px-3 py-3 rounded-[4px] font-bold bg-white text-[16px] hover:bg-gray-50 transition-all cursor-pointer flex items-center justify-center gap-2 group">
                Contact Sales
                 
              </button>
            </div>
          </div>

          
          <div className="hidden lg:flex lg:w-[35%] relative justify-center lg:justify-end items-center">
            
            
            <motion.div
              animate={{ 
                y: [0, -20, 0], 
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="relative z-10 w-full"
            >
              <img 
                src="https://www.pubnub.com/_next/static/media/live-events.da89afc2.png" 
                alt="PubNub Hero Graphic" 
                className="w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              />
            </motion.div>

            
            <motion.div
              animate={{ 
                y: [0, 20, 0], 
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: 1 
              }}
              className="absolute -top-10 -left-10 w-24 z-20"
            >
               
            </motion.div>
            
    <motion.img
      src="https://www.pubnub.com/_next/static/media/healthcare.983824c0.png"
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1, y: [0, -15, 0] }}
      transition={{ 
        y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        opacity: { duration: 1 } 
      }}
       
      className="absolute top-[-10%] left-[-15%] w-[120px] z-20 drop-shadow-lg"
    />

     
    <motion.img
      src="https://www.pubnub.com/_next/static/media/e-commerce.9cb85a81.png"
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1, y: [0, 15, 0] }}
      transition={{ 
        y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
        opacity: { duration: 1 } 
      }}
      
      className="absolute top-[20%] right-[-10%] w-[140px] z-20 drop-shadow-lg"
    />

     
    <motion.img
      src="https://www.pubnub.com/_next/static/media/emoji.44776ab0.png"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: [0, -10, 0], opacity: 1 }}
      transition={{ 
        y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 },
        opacity: { duration: 1 } 
      }}
      
      className="absolute bottom-[-5%] left-[10%] w-[160px] z-20 drop-shadow-lg"
    />

            
            <div className="absolute w-[120%] h-[120%] bg-blue-500/10 blur-[100px] rounded-full -z-10"></div>
          </div>
          
          </div>

        </div>
      
    </section>
  );
};

export default Hero;