import React from 'react';
import { MessageSquare, Bell, Users, ShieldCheck, Zap, Globe } from 'lucide-react';

const FeatureSection = () => {
  const logos = [
    { name: 'RingCentral', url: 'https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2Ff46e23d4643a4bf788596429b5c2af56/?quality=10&width=170' },
    { name: 'LifeChurch', url: 'https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2F4984ae2907cf46ec9cc253508c49d745/?quality=10&width=170' },
    { name: 'Ticketmaster', url: 'https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2Fdd526ce0b28f45cdb71d2278a854cf4b/?quality=10&width=170' },
    { name: 'gameloft', url: 'https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2Fc921f23cfb2e4ecebfcc787446f87448/?quality=10&width=170' },
    { name: 'Beamable', url: 'https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2F0e95319cbecc4f8f81b184ea6bb5a0e3/?quality=10&width=170' },
     {name:'fanhub',url:'https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2Fcf5af31a6d604aa3b3b63ded73614255/?quality=10&width=170'},
     {name:'logitech',url:'https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2Fc9ec45c07296487986410c20165871c0/?quality=10&width=170'},
     {name:'yelp',url:'https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2Fbf1410efd7c74490bb9b95df1244e9cf/?quality=10&width=170'},
     {name:'servicemax',url:'https://www.pubnub.com/cdn/b/api/v1/image/assets%2F0ee4d50ccdc943eda308d1099e2b1915%2F9b67a98f78ef444bb366cc45c2445d5d/?quality=10&width=170'},
];

  return (
     <div className="w-full pt-20 pb-10 overflow-hidden">
      
      <div className="relative flex overflow-x-hidden">
        
        
        <div className="flex animate-marquee whitespace-nowrap items-center gap-20 md:gap-32">
          {logos.concat(logos).map((logo, index) => (
            <img 
              key={index}
              src={logo.url} 
              alt={logo.name} 
              className="h-10 lg:h-14 w-auto mx-12 lg:mx-5 grayscale brightness-0 opacity-100 hover:opacity-100 transition-opacity"
            />
          ))}
        </div>

        
        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10"></div>
      </div>
    </div>
  );
};

export default FeatureSection;