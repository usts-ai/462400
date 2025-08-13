import React from 'react';
import { motion } from 'framer-motion';
import { teamMembers } from '../data/mockData';

const TeamMembers: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="bg-white p-6 rounded-xl shadow-md"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Votre équipe</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-sm text-[#007BFF] hover:text-[#40E0D0] transition-colors duration-200"
        >
          Gérer l'équipe
        </motion.button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {teamMembers.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ 
              scale: 1.03,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' 
            }}
            className="flex items-center p-3 border border-gray-100 rounded-lg hover:border-[#40E0D0] transition-all duration-200"
          >
            <img 
              src={member.avatar} 
              alt={member.name} 
              className="w-12 h-12 rounded-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.onerror = null;
                target.src = 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150';
              }}
            />
            <div className="ml-3">
              <h3 className="font-medium text-gray-900">{member.name}</h3>
              <p className="text-sm text-gray-500">{member.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-6 text-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#007BFF] to-[#40E0D0] rounded-md shadow-sm hover:shadow-md transition-shadow duration-200"
        >
          Ajouter un membre
        </motion.button>
      </div>
    </motion.div>
  );
};

export default TeamMembers;
