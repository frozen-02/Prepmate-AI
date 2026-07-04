import { DIFFICULTY_COLORS } from '../../constants';

export default function Badge({ children, difficulty, className = '' }) {
  const colorClass = difficulty
    ? DIFFICULTY_COLORS[difficulty] || 'bg-gray-100 text-gray-700'
    : 'bg-indigo-100 text-indigo-700';

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorClass} ${className}`}>
      {children}
    </span>
  );
}
