import React, { useState, useEffect } from 'react';

interface CountdownProps {
  targetDate: string; // YYYY-MM-DD
  transparent?: boolean;
}

const Countdown: React.FC<CountdownProps> = ({ targetDate, transparent = false }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const TimeBox = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center mx-2 sm:mx-3">
      <div className={`w-14 h-14 sm:w-16 sm:h-16 ${transparent ? 'bg-white/10 backdrop-blur-md border border-white/30 text-white' : 'bg-white/80 backdrop-blur-sm border border-wedding-gold/30 text-gray-800'} rounded-lg shadow-lg flex items-center justify-center`}>
        <span className="text-xl sm:text-2xl font-bold font-serif">
          {value < 10 ? `0${value}` : value}
        </span>
      </div>
      <span className={`text-[10px] sm:text-xs mt-2 font-medium uppercase tracking-wider ${transparent ? 'text-white/80' : 'text-gray-600'}`}>
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex justify-center flex-wrap py-4">
      <TimeBox value={timeLeft.days} label="Ngày" />
      <TimeBox value={timeLeft.hours} label="Giờ" />
      <TimeBox value={timeLeft.minutes} label="Phút" />
      <TimeBox value={timeLeft.seconds} label="Giây" />
    </div>
  );
};

export default Countdown;