import React from 'react';
import { Heart } from 'lucide-react';

interface CalendarProps {
  dateStr: string; // YYYY-MM-DD
  transparent?: boolean;
}

const Calendar: React.FC<CalendarProps> = ({ dateStr, transparent = false }) => {
  const date = new Date(dateStr);
  const day = date.getDate();
  const month = date.getMonth(); // 0-indexed
  const year = date.getFullYear();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 (Sun) - 6 (Sat)
  
  const weekDays = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  const daysArray = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    daysArray.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    daysArray.push(i);
  }

  const textColor = transparent ? 'text-white' : 'text-gray-800';
  const subTextColor = transparent ? 'text-white/70' : 'text-gray-500';
  const headerBg = transparent ? 'bg-white/10 border border-white/20' : 'bg-wedding-red/5';

  return (
    <div className={`w-full max-w-sm mx-auto ${transparent ? '' : 'bg-white rounded-xl shadow-md border border-gray-100'} p-4`}>
      <div className={`text-center mb-4 ${headerBg} p-2 rounded-lg`}>
        <h3 className={`font-serif text-xl font-bold ${transparent ? 'text-white' : 'text-wedding-red'} uppercase`}>
          Tháng {month + 1} / {year}
        </h3>
      </div>
      
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((d) => (
          <div key={d} className={`text-center text-xs font-bold ${subTextColor} py-1`}>
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {daysArray.map((d, index) => {
            const isToday = d === day;
            return (
                <div key={index} className="aspect-square flex items-center justify-center relative">
                    {d && (
                        isToday ? (
                          <div className={`relative flex items-center justify-center text-wedding-red animate-pulse`}>
                              <Heart fill="currentColor" size={36} />
                              <span className={`absolute text-[11px] text-white font-bold pt-0.5`}>{d}</span>
                          </div>
                        ) : (
                          <div className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium transition-colors ${textColor} hover:bg-white/20`}>
                            {d}
                          </div>
                        )
                    )}
                </div>
            );
        })}
      </div>
    </div>
  );
};

export default Calendar;