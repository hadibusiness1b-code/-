/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { MessageCircle, Mail, Phone, ArrowUpLeft } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-pink-50 flex items-center justify-center p-6 text-slate-800 selection:bg-pink-200 overflow-hidden relative font-sans" dir="rtl">
      
      {/* Abstract Background Decoration */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-white opacity-80 blur-[80px]" />
        <div className="absolute top-[50%] -right-[15%] w-[40vw] h-[40vw] rounded-full bg-pink-200/50 blur-[100px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md bg-white/70 backdrop-blur-2xl border border-white p-10 rounded-[2.5rem] shadow-2xl shadow-pink-200/40 relative z-10 text-center"
      >
        
        {/* Avatar / Logo Box */}
        <motion.div 
          whileHover={{ scale: 1.05, rotate: 5 }}
          className="w-24 h-24 bg-gradient-to-tr from-pink-400 to-rose-400 rounded-[1.5rem] mx-auto flex items-center justify-center shadow-lg shadow-pink-400/30 mb-8"
        >
          <span className="text-4xl font-black text-white mix-blend-overlay">ي</span>
        </motion.div>

        {/* Headings */}
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-500 mb-4 tracking-tight">
          بضانو ليوسف
        </h1>
        
        <p className="text-slate-600 mb-10 leading-relaxed text-base px-2 font-medium">
          أولاً تقديم أفضل الخدمات لبضان يوسف
        </p>

        {/* Action Buttons */}
        <div className="space-y-4">
          <motion.button 
            id="primary-contact-btn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full group flex items-center justify-center gap-3 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white py-4 px-6 rounded-2xl font-bold text-lg shadow-lg shadow-pink-300/50 transition-all border border-pink-400/20"
          >
            <MessageCircle className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
            <span>للتواصل الآن</span>
            <ArrowUpLeft className="w-4 h-4 mr-auto opacity-70 group-hover:opacity-100 group-hover:-translate-x-1 group-hover:-translate-y-1 transition-all" />
          </motion.button>
          
          <div className="flex gap-4 justify-center">
            <motion.button 
              id="email-btn"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-pink-50 text-pink-700 py-3.5 rounded-2xl transition-colors border border-pink-100 hover:border-pink-200 font-semibold shadow-sm"
            >
              <Mail className="w-4 h-4" />
              <span>البريد</span>
            </motion.button>
            
            <motion.button 
              id="phone-btn"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-pink-50 text-pink-700 py-3.5 rounded-2xl transition-colors border border-pink-100 hover:border-pink-200 font-semibold shadow-sm"
            >
              <Phone className="w-4 h-4" />
              <span>اتصال</span>
            </motion.button>
          </div>
          
          {/* Custom Options */}
          <div className="pt-6 mt-6 border-t border-pink-100 space-y-3 px-1 text-right">
            <h2 className="text-pink-400 text-sm font-bold mb-3">خيارات إضافية:</h2>
            
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-between px-5 py-4 bg-white/80 hover:bg-white rounded-xl border border-pink-100 hover:border-pink-200 text-slate-700 hover:text-pink-700 transition-all shadow-sm group"
            >
              <span className="font-bold text-base">وجعاة</span>
              <ArrowUpLeft className="w-5 h-5 text-pink-300 group-hover:text-pink-500 transition-colors" />
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-between px-5 py-4 bg-white/80 hover:bg-white rounded-xl border border-pink-100 hover:border-pink-200 text-slate-700 hover:text-pink-700 transition-all shadow-sm group"
            >
              <span className="font-bold text-base">تلخبطة من تاني</span>
              <ArrowUpLeft className="w-5 h-5 text-pink-300 group-hover:text-pink-500 transition-colors" />
            </motion.button>
            
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-between px-5 py-4 bg-white/80 hover:bg-white rounded-xl border border-pink-100 hover:border-pink-200 text-slate-700 hover:text-pink-700 transition-all shadow-sm group"
            >
              <span className="font-bold text-base">مبضنة</span>
              <ArrowUpLeft className="w-5 h-5 text-pink-300 group-hover:text-pink-500 transition-colors" />
            </motion.button>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
