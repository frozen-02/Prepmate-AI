import { useState, useEffect, useRef, useCallback } from 'react';
import { Timer, Pause, Play, RotateCcw } from 'lucide-react';
import { TIMER_DURATIONS } from '../constants/index.js';

const STORAGE_KEY = 'prepmate_timer';

export default function InterviewTimer({ onTimeout, autoSubmitRef }) {
  const [duration, setDuration] = useState(30);
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const { duration: d, timeLeft: t, isRunning: r, timestamp } = JSON.parse(saved);
        if (r && timestamp) {
          const elapsed = Math.floor((Date.now() - timestamp) / 1000);
          const remaining = Math.max(0, t - elapsed);
          setDuration(d);
          setTimeLeft(remaining);
          setIsRunning(remaining > 0);
        } else {
          setDuration(d);
          setTimeLeft(t);
        }
      } catch { /* ignore */ }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ duration, timeLeft, isRunning, timestamp: Date.now() })
    );
  }, [duration, timeLeft, isRunning]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            onTimeout?.();
            autoSubmitRef?.current?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, onTimeout, autoSubmitRef]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const getTimerColor = () => {
    if (timeLeft <= 60) return 'bg-red-500 text-white';
    if (timeLeft <= 300) return 'bg-orange-500 text-white';
    return 'bg-indigo-600 text-white';
  };

  const handleDurationChange = (mins) => {
    setDuration(mins);
    setTimeLeft(mins * 60);
    setIsRunning(false);
  };

  const reset = () => {
    setTimeLeft(duration * 60);
    setIsRunning(false);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {isExpanded ? (
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4 w-64 animate-fade-in">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-700">Interview Timer</span>
            <button onClick={() => setIsExpanded(false)} className="text-xs text-gray-400 hover:text-gray-600">
              Minimize
            </button>
          </div>
          <div className={`text-3xl font-bold text-center py-3 rounded-lg mb-3 ${getTimerColor()}`}>
            {formatTime(timeLeft)}
          </div>
          <div className="flex gap-1 mb-3">
            {TIMER_DURATIONS.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => handleDurationChange(value)}
                className={`flex-1 text-xs py-1 rounded transition-colors ${
                  duration === value ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="flex-1 flex items-center justify-center gap-1 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 transition-colors"
            >
              {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isRunning ? 'Pause' : 'Start'}
            </button>
            <button
              onClick={reset}
              className="px-3 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsExpanded(true)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full shadow-md transition-all duration-200 ${getTimerColor()}`}
        >
          <Timer className="w-4 h-4" />
          <span className="font-mono font-semibold text-sm">{formatTime(timeLeft)}</span>
        </button>
      )}
    </div>
  );
}
