import React from 'react';
import { User, Phone, Mail, Facebook, Youtube } from 'lucide-react';

const ContactCard: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden relative transition-all duration-300 hover:shadow-xl">
      {/* Blue Top Bar */}
      <div className="h-2 bg-blue-600 w-full"></div>
      
      <div className="p-6 flex flex-col items-center">
        {/* Logo Circular Badge */}
        <div className="relative mb-6">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full blur opacity-40"></div>
          <div className="relative bg-white rounded-full p-2 shadow-sm border border-slate-100">
             <img 
               src="https://lh3.googleusercontent.com/d/1xnVHHsk932LdB_jFA11RfaYdLEMStSCy" 
               alt="Thầy Phúc Logo" 
               className="w-28 h-28 object-contain rounded-full"
               referrerPolicy="no-referrer"
             />
          </div>
        </div>

        {/* List of Contact Items */}
        <div className="w-full space-y-4">
          {/* Card item 1: Thiết kế */}
          <div className="flex items-center space-x-4 bg-slate-50/75 p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors duration-200">
            <div className="flex-shrink-0 w-11 h-11 bg-white rounded-xl border border-blue-50 flex items-center justify-center text-blue-600 shadow-sm">
              <User size={20} />
            </div>
            <div>
              <p className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">THIẾT KẾ</p>
              <p className="text-sm font-bold text-slate-800">Đường Hồng Phúc</p>
            </div>
          </div>

          {/* Card item 2: Zalo/ĐT */}
          <div className="flex items-center space-x-4 bg-slate-50/75 p-4 rounded-2xl border border-blue-100 hover:bg-blue-50/50 transition-colors duration-200">
            <div className="flex-shrink-0 w-11 h-11 bg-white rounded-xl border border-blue-100 flex items-center justify-center text-blue-600 shadow-sm">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-[10px] font-extrabold tracking-wider text-blue-500 uppercase">ZALO/ĐT</p>
              <p className="text-sm font-bold text-blue-600">0985 516 507</p>
            </div>
          </div>

          {/* Card item 3: Email */}
          <div className="flex items-center space-x-4 bg-slate-50/75 p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors duration-200">
            <div className="flex-shrink-0 w-11 h-11 bg-white rounded-xl border border-slate-100 flex items-center justify-center text-slate-600 shadow-sm">
              <Mail size={20} />
            </div>
            <div>
              <p className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">EMAIL</p>
              <p className="text-sm font-bold text-slate-800">Phuc0103@gmail.com</p>
            </div>
          </div>

          {/* Card item 4: Facebook */}
          <div className="flex items-center space-x-4 bg-slate-50/75 p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors duration-200">
            <div className="flex-shrink-0 w-11 h-11 bg-white rounded-xl border border-slate-100 flex items-center justify-center text-blue-600 shadow-sm">
              <Facebook size={20} />
            </div>
            <div>
              <p className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">FACEBOOK</p>
              <p className="text-sm font-bold text-slate-800">thầy Phúc</p>
            </div>
          </div>

          {/* Card item 5: Youtube */}
          <div className="flex items-center space-x-4 bg-slate-50/75 p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors duration-200">
            <div className="flex-shrink-0 w-11 h-11 bg-white rounded-xl border border-slate-100 flex items-center justify-center text-red-600 shadow-sm">
              <Youtube size={20} />
            </div>
            <div>
              <p className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">YOUTUBE</p>
              <p className="text-sm font-bold text-slate-800">thầy Phúc</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactCard;
