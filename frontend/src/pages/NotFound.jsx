import { Link } from 'react-router-dom';
import { Brain, Home } from 'lucide-react';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <Brain className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
        <h1 className="text-6xl font-bold text-gray-900 mb-2">404</h1>
        <p className="text-lg text-gray-500 mb-6">Page not found</p>
        <Link to="/dashboard">
          <Button><Home className="w-4 h-4" /> Back to Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
