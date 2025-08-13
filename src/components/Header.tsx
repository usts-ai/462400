import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  return (
    <header className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <span className="text-white font-bold text-2xl">CalendSaaS</span>
            <div className="hidden md:flex ml-10 space-x-8">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#" 
                className="text-white hover:text-blue-100 px-3 py-2 rounded-md font-medium"
              >
                Tableau de bord
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#" 
                className="text-white hover:text-blue-100 px-3 py-2 rounded-md font-medium"
              >
                Rendez-vous
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#" 
                className="text-white hover:text-blue-100 px-3 py-2 rounded-md font-medium"
              >
                Disponibilités
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#" 
                className="text-white hover:text-blue-100 px-3 py-2 rounded-md font-medium"
              >
                Intégrations
              </motion.a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-4"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-1 rounded-full text-white hover:bg-blue-600 cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400"></span>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="hidden md:flex items-center cursor-pointer"
            >
              <img src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150" alt="Avatar" className="h-8 w-8 rounded-full" />
              <span className="ml-2 text-sm font-medium text-white">Emma Dubois</span>
            </motion.div>
            
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:text-blue-100 focus:outline-none"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
                </svg>
              </button>
            </div>
          </motion.div>
        </div>
        
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-2"
          >
            <a href="#" className="block px-3 py-2 rounded-md text-white font-medium hover:bg-blue-600">Tableau de bord</a>
            <a href="#" className="block px-3 py-2 rounded-md text-white font-medium hover:bg-blue-600">Rendez-vous</a>
            <a href="#" className="block px-3 py-2 rounded-md text-white font-medium hover:bg-blue-600">Disponibilités</a>
            <a href="#" className="block px-3 py-2 rounded-md text-white font-medium hover:bg-blue-600">Intégrations</a>
            <div className="flex items-center px-3 py-2">
              <img src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150" alt="Avatar" className="h-8 w-8 rounded-full" />
              <span className="ml-2 text-sm font-medium text-white">Emma Dubois</span>
            </div>
          </motion.div>
        )}
      </div>
    </header>
  );
};

export default Header;
