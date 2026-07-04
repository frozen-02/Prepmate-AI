export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export const LANGUAGES = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'cpp', label: 'C++' },
];

export const DIFFICULTY_COLORS = {
  Easy: 'bg-green-100 text-green-700 border-green-200',
  Medium: 'bg-orange-100 text-orange-700 border-orange-200',
  Hard: 'bg-red-100 text-red-700 border-red-200',
};

export const TARGET_ROLES = [
  'SDE-1',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Engineer',
];

export const COMMON_SKILLS = [
  'JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js',
  'MongoDB', 'SQL', 'Data Structures', 'Algorithms', 'System Design',
  'AWS', 'Docker', 'Git', 'TypeScript', 'Machine Learning',
];

export const TIMELINE_OPTIONS = [
  { value: 4, label: '4 Weeks' },
  { value: 8, label: '8 Weeks' },
  { value: 12, label: '12 Weeks' },
  { value: 16, label: '16 Weeks' },
];

export const TIMER_DURATIONS = [
  { value: 15, label: '15 min' },
  { value: 30, label: '30 min' },
  { value: 45, label: '45 min' },
  { value: 60, label: '60 min' },
];

export const MAX_PDF_SIZE = 5 * 1024 * 1024;

export const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { path: '/dsa', label: 'DSA Interview', icon: 'Code2' },
  { path: '/hr', label: 'HR Interview', icon: 'MessageSquare' },
  { path: '/resume', label: 'Resume Analyzer', icon: 'FileText' },
  { path: '/roadmap', label: 'Roadmap', icon: 'Map' },
  { path: '/history', label: 'History', icon: 'History' },
];
