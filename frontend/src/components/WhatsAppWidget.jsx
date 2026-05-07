import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';

const WHATSAPP_NUMBER = '919937032631'; // Updated number
const WHATSAPP_MESSAGE = 'Hi LaundryRage! I have a question about your laundry services.';

const WhatsAppWidget = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <div className="fixed bottom-24 sm:bottom-6 right-4 sm:right-6 z-40" id="whatsapp-widget">
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            className="absolute right-16 bottom-2 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 pr-8 whitespace-nowrap"
          >
            <p className="text-sm font-semibold text-gray-900">Need help? Chat with us! 💬</p>
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-gray-300 hover:text-gray-500 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            {/* Triangle pointer */}
            <div className="absolute right-[-6px] bottom-4 w-3 h-3 bg-white border-r border-b border-gray-100 rotate-[-45deg]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg transition-shadow duration-300"
        style={{
          background: 'linear-gradient(135deg, #25D366, #128C7E)',
          boxShadow: isHovered
            ? '0 8px 25px rgba(37, 211, 102, 0.5)'
            : '0 4px 14px rgba(37, 211, 102, 0.35)'
        }}
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </motion.a>
    </div>
  );
};

export default WhatsAppWidget;
