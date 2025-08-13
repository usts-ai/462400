import React from 'react';
import { motion } from 'framer-motion';
import { availabilityTimeSlots } from '../data/mockData';

const AvailabilitySchedule: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-white p-6 rounded-xl shadow-md"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Vos disponibilités</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-3 py-1 text-sm text-white bg-gradient-to-r from-[#007BFF] to-[#40E0D0] rounded-md"
        >
          Modifier
        </motion.button>
      </div>
      
      <div className="space-y-3">
        {availabilityTimeSlots.map((slot, index) => (
          <motion.div
            key={slot.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.07 }}
            className="flex justify-between items-center p-3 border border-gray-100 rounded-lg"
          >
            <div className="font-medium text-gray-800">{slot.day}</div>
            <div className="flex items-center">
              <span className="text-sm text-gray-500">{slot.start} - {slot.end}</span>
              <div className="h-4 w-4 bg-green-500 rounded-full ml-3"></div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center">
          <div className="h-3 w-3 bg-green-500 rounded-full"></div>
          <span className="ml-2 text-sm text-gray-600">Disponible</span>
          
          <div className="h-3 w-3 bg-red-500 rounded-full ml-6"></div>
          <span className="ml-2 text-sm text-gray-600">Non disponible</span>
        </div>
      </div>
    </motion.div>
  );
};

export default AvailabilitySchedule;
