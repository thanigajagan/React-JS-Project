import React from 'react';
import { motion } from 'framer-motion';

const ROWS = [
  { id: 'A', seats: 12, offset: 0 },
  { id: 'B', seats: 14, offset: 1 },
  { id: 'C', seats: 16, offset: 2 },
  { id: 'D', seats: 18, offset: 3 },
  { id: 'E', seats: 18, offset: 3 },
  { id: 'F', seats: 20, offset: 4 },
  { id: 'G', seats: 20, offset: 4 },
  { id: 'H', seats: 22, offset: 5 },
];

const SeatMap = ({ selectedSeats, onToggleSeat }) => {
  // Simulate booked seats
  const bookedSeats = ['A-4', 'A-5', 'B-1', 'B-2', 'C-10', 'D-6', 'D-7', 'E-3', 'F-12', 'G-1', 'H-14'];

  const getSeatStyles = (isSelected, isBooked) => {
    if (isBooked) return 'bg-slate-800 cursor-not-allowed opacity-40';
    if (isSelected) return 'bg-primary shadow-[0_0_15px_rgba(255,77,77,0.6)] border-primary-light scale-110';
    return 'bg-slate-200 hover:bg-slate-300 hover:scale-105 border-transparent';
  };

  return (
    <div className="py-12 overflow-hidden select-none">
      {/* Cinematic Stage Area */}
      <div className="relative w-3/4 mx-auto mb-24">
        <div className="h-2 w-full bg-slate-200 rounded-full blur-[2px] opacity-30" />
        <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_20px_#FF4D4D]" />
        <div className="mt-6 text-center">
          <span className="text-[10px] font-black text-slate-300 uppercase tracking-[1.5em] block">Performance Stage Area</span>
        </div>
      </div>

      {/* Curved Seating Layout */}
      <div className="flex flex-col items-center gap-4 py-8">
        {ROWS.map((row, rowIndex) => (
          <div key={row.id} className="flex items-center gap-8">
             <span className="text-[10px] font-black text-slate-300 w-4">{row.id}</span>
             <div className="relative flex gap-2">
                {Array.from({ length: row.seats }).map((_, i) => {
                  const seatId = `${row.id}-${i + 1}`;
                  const isBooked = bookedSeats.includes(seatId);
                  const isSelected = selectedSeats.includes(seatId);
                  
                  // Calculate curve offset
                  const centerIndex = (row.seats - 1) / 2;
                  const distanceFromCenter = Math.abs(i - centerIndex);
                  const curveY = (distanceFromCenter * distanceFromCenter) * (0.8 + rowIndex * 0.1);

                  return (
                    <motion.button
                      key={seatId}
                      disabled={isBooked}
                      onClick={() => onToggleSeat(seatId)}
                      style={{ y: curveY }}
                      className={`
                        w-6 h-7 sm:w-8 sm:h-9 rounded-t-lg rounded-b-sm border-t-2 transition-all duration-300 relative group
                        ${getSeatStyles(isSelected, isBooked)}
                      `}
                    >
                       {!isBooked && (
                         <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                           {i + 1}
                         </span>
                       )}
                    </motion.button>
                  );
                })}
             </div>
             <span className="text-[10px] font-black text-slate-300 w-4">{row.id}</span>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-12 pt-10 mt-24 border-t border-slate-100">
        {[
          { color: 'bg-slate-200', label: 'Available' },
          { color: 'bg-primary shadow-[0_0_10px_rgba(255,77,77,0.4)]', label: 'Selected' },
          { color: 'bg-slate-800 opacity-40', label: 'Sold Out' }
        ].map(item => (
          <div key={item.label} className="flex items-center gap-3">
             <div className={`w-4 h-5 rounded-t-md rounded-b-sm ${item.color}`} />
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SeatMap;
