import React from 'react';
import { Facebook, Twitter, Linkedin, Youtube, Instagram } from 'lucide-react';

const Footer = () => {
  const footerData = [
    {
      title: "PUBNUB PLATFORM",
      links: ["Overview", "Core Services", "Decision Intelligence", "Global Network", "Integrations", "Generative AI", "AI MCP Server", "Security & Compliance", "Pricing"]
    },
    {
      title: "USE CASE",
      links: ["Chat", "Live Audience Engagement", "Multi-User Collaboration", "IoT Device Control", "Real-Time Workflows", "Geolocation & Dispatch", "Edge Messaging", "Event Driven Architecture", "LiveOps", "Gamification", "Auto-Moderation"]
    },
    {
      title: "INDUSTRY",
      links: ["Sports, Media & Entertainment", "Digital Healthcare", "iGaming, Betting & Casino", "Gaming", "Enterprise SaaS", "Transport, Delivery & Logistics", "eCommerce", "Push Notifications", "Call Centers & Customer Care", "Social & Lifestyle", "FinTech"]
    },
    {
      title: "RESOURCES",
      links: ["Blog", "Customers", "Demos", "Tutorials", "eBook", "Glossary"]
    },
    {
      title: "ABOUT",
      links: ["Our Company", "Careers", "Support", "Partners", "Privacy Policy", "Terms and Conditions", "Bug Bounty Policy", "Contact Us", "Trust Center", "Cookies Policy", "Cookies Settings"]
    }
  ];

  return (
     
       
    <footer className="w-full bg-white pt-10 font-nunito">
      
      
      <div className="bg-[#001143] rounded-t-[60px] md:rounded-t-[100px] pt-24 pb-12 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
            {footerData.map((section, idx) => (
              <div key={idx}>
                <h4 className="text-white text-[13px] font-[900] tracking-[0.15em] mb-8 opacity-90">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <a href="#" className="text-gray-300 hover:text-white transition-colors text-[14px] font-medium block">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          
          <div className="mt-28 pt-10 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-10">
            
            
            <p className="text-gray-400 text-[13px] text-center lg:text-left leading-relaxed">
              © 2010 - 2026 PubNub Inc. All Rights Reserved. PUBNUB and the PUBNUB logo are <br className="hidden lg:block" />
              trademarks or registered trademarks of PubNub Inc. in the U.S. and other countries.
            </p>

            
            <div className="flex items-center gap-4">
              {[Facebook, Twitter, Linkedin, Youtube, Instagram].map((Icon, idx) => (
                <a key={idx} href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-[#CF202E] transition-all border border-white/5">
                  <Icon size={16} />
                </a>
              ))}
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;