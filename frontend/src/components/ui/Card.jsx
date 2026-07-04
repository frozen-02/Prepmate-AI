export default function Card({ children, className = '', padding = true }) {
  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-100 ${padding ? 'p-6' : ''} ${className}`}>
      {children}
    </div>
  );
}
