import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-blue-600 text-white shadow-md">
      <div className="max-w-[1440px] mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative group">
            <div className="absolute -inset-1 bg-white rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative h-12 w-12 bg-white rounded-full flex items-center justify-center shadow-md overflow-hidden">
               <img 
                 src="https://lh3.googleusercontent.com/d/1xnVHHsk932LdB_jFA11RfaYdLEMStSCy" 
                 alt="Logo" 
                 className="h-11 w-11 object-contain rounded-full"
                 referrerPolicy="no-referrer"
               />
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white">
              TÍCH HỢP NĂNG LỰC SỐ VÀO GIÁO ÁN
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
