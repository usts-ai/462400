import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import AppointmentChart from '../components/AppointmentChart';
import UpcomingAppointments from '../components/UpcomingAppointments';
import AvailabilitySchedule from '../components/AvailabilitySchedule';
import TeamMembers from '../components/TeamMembers';
import Footer from '../components/Footer';

import { statsData, upcomingAppointments } from '../data/mockData';

const Dashboard: React.FC = () => {
  // Animation pour l'effet de défilement lors du chargement de la page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Section Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-bold text-gray-900">Bonjour, Emma</h1>
          <p className="text-gray-600 mt-1">Voici un aperçu de votre activité et de vos prochains rendez-vous.</p>
        </motion.div>
        
        {/* Stats Cards */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {statsData.map((stat, index) => (
            <StatCard key={stat.id} stat={stat} delay={index} />
          ))}
        </div>
        
        {/* Charts & Main Content */}
        <div className="mb-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart */}
          <div className="lg:col-span-2">
            <AppointmentChart />
          </div>
          
          {/* Lien rapide */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-[#007BFF] to-[#40E0D0] p-6 rounded-xl shadow-md text-white flex flex-col justify-between"
          >
            <div>
              <h2 className="text-xl font-bold mb-4">Créer un nouveau lien de rendez-vous</h2>
              <p className="text-blue-50 mb-8">Partagez ce lien avec vos clients pour leur permettre de réserver facilement un créneau selon vos disponibilités.</p>
            </div>
            <div className="space-y-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 px-4 bg-white text-[#007BFF] font-medium rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 flex items-center justify-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                Créer un lien
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 px-4 border border-white text-white font-medium rounded-lg hover:bg-white hover:bg-opacity-10 transition-colors duration-200"
              >
                Gérer les liens existants
              </motion.button>
            </div>
          </motion.div>
        </div>
        
        {/* Secondary Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Upcoming Appointments */}
          <div className="lg:col-span-3">
            <UpcomingAppointments appointments={upcomingAppointments} />
          </div>
          
          {/* Side Content */}
          <div className="lg:col-span-2 space-y-8">
            <AvailabilitySchedule />
            <TeamMembers />
          </div>
        </div>
        
        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 p-8 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] rounded-xl shadow-lg text-white text-center"
        >
          <h2 className="text-2xl font-bold mb-4">Optimisez davantage votre gestion de rendez-vous</h2>
          <p className="text-lg text-blue-50 mb-8 max-w-3xl mx-auto">
            Découvrez nos fonctionnalités premium pour automatiser vos rappels, synchroniser avec votre calendrier et bien plus encore.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="py-3 px-8 bg-white text-[#007BFF] font-medium rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              Découvrir le plan Premium
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="py-3 px-8 border border-white text-white font-medium rounded-lg hover:bg-white hover:bg-opacity-10 transition-colors duration-200"
            >
              Voir la comparaison des plans
            </motion.button>
          </div>
        </motion.div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
