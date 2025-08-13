import React from 'react';
import { motion } from 'framer-motion';
import { StatData } from '../data/mockData';

interface StatCardProps {
  stat: StatData;
  delay: number;
}

const StatCard: React.FC<StatCardProps> = ({ stat, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: delay * 0.1 }}
      whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
      className="bg-white p-6 rounded-xl shadow-md flex items-start"
    >
      <div className="flex-shrink-0">
        <div 
          className="w-12 h-12 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${stat.color}20` }}
        >
          {stat.icon === 'calendar' && (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" style={{ color: stat.color }} viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
          )}
          {stat.icon === 'check' && (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" style={{ color: stat.color }} viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
          {stat.icon === 'user' && (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" style={{ color: stat.color }} viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          )}
          {stat.icon === 'clock' && (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" style={{ color: stat.color }} viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
          )}
        </div>
      </div>
      <div className="ml-4">
        <h2 className="text-sm font-medium text-gray-500">{stat.label}</h2>
        <div className="flex items-baseline">
          <span className="text-2xl font-semibold text-gray-900">{stat.value}</span>
          {stat.label === 'Taux de présence' && <span className="text-sm text-gray-500 ml-1">%</span>}
        </div>
        <div className="mt-1 flex items-center">
          <span className={`text-xs font-medium ${stat.change > 0 ? 'text-green-500' : 'text-red-500'}`}>
            {stat.change > 0 ? '+' : ''}{stat.change}%
          </span>
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className={`h-3 w-3 ml-1 ${stat.change > 0 ? 'text-green-500' : 'text-red-500'}`} 
            viewBox="0 0 20 20" 
            fill="currentColor"
          >
            <path 
              fillRule="evenodd" 
              d={
                stat.change > 0 
                  ? "M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                  : "M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z"
              } 
              clipRule="evenodd" 
            />
          </svg>
          <span className="text-xs text-gray-400 ml-1">vs mois dernier</span>
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
