import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { chartData } from '../data/mockData';

const AppointmentChart: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Pour s'assurer que le canvas a la bonne taille
    const parent = canvas.parentElement;
    if (parent) {
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    }
    
    const width = canvas.width;
    const height = canvas.height;
    const padding = 40;
    const chartWidth = width - 2 * padding;
    const chartHeight = height - 2 * padding;
    
    // Effacer le canvas
    ctx.clearRect(0, 0, width, height);
    
    // Trouver la valeur maximum pour l'échelle
    const maxValue = Math.max(...chartData.map(d => d.appointments)) * 1.2;
    
    // Dessiner les axes
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Dessiner les lignes horizontales
    const horizontalLines = 5;
    ctx.beginPath();
    ctx.strokeStyle = '#f3f4f6';
    ctx.lineWidth = 1;
    for (let i = 0; i < horizontalLines; i++) {
      const y = padding + i * (chartHeight / horizontalLines);
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
    }
    ctx.stroke();
    
    // Dessiner les barres
    const barWidth = chartWidth / (chartData.length * 2);
    const barSpacing = barWidth / 2;
    
    chartData.forEach((data, i) => {
      const x = padding + i * (barWidth * 2) + barSpacing;
      const barHeight = (data.appointments / maxValue) * chartHeight;
      const y = height - padding - barHeight;
      
      // Dessiner le dégradé
      const gradient = ctx.createLinearGradient(x, y, x, height - padding);
      gradient.addColorStop(0, '#007BFF');
      gradient.addColorStop(1, '#40E0D0');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barHeight, [4, 4, 0, 0]);
      ctx.fill();
      
      // Ajouter les labels
      ctx.fillStyle = '#6B7280';
      ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(data.day, x + barWidth / 2, height - padding + 20);
      
      // Ajouter les valeurs
      ctx.fillStyle = '#1F2937';
      ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(data.appointments.toString(), x + barWidth / 2, y - 10);
    });
  }, []);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-white p-6 rounded-xl shadow-md h-80"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Aperçu des rendez-vous</h2>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200">Semaine</button>
          <button className="px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200">Mois</button>
          <button className="px-3 py-1 text-sm text-white bg-gradient-to-r from-[#007BFF] to-[#40E0D0] rounded-md">Année</button>
        </div>
      </div>
      <div className="h-64 w-full relative">
        <canvas ref={canvasRef} className="w-full h-full"></canvas>
      </div>
    </motion.div>
  );
};

export default AppointmentChart;
