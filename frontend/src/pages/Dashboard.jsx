import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend,
} from 'recharts';
import { Code2, MessageSquare, TrendingUp, Flame, FileText, Map } from 'lucide-react';
import { analyticsAPI } from '../api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { SkeletonCard } from '../components/ui/Skeleton';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    analyticsAPI.getSummary()
      .then(({ data: d }) => setData(d))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
        <SkeletonCard />
      </div>
    );
  }

  const stats = [
    { label: 'Total Attempts', value: data?.totalAttempts || 0, icon: TrendingUp, color: 'text-indigo-600 bg-indigo-50' },
    { label: 'Avg DSA Score', value: `${data?.avgCorrectnessScore || 0}%`, icon: Code2, color: 'text-green-600 bg-green-50' },
    { label: 'Avg HR Score', value: `${data?.avgHRScore || 0}%`, icon: MessageSquare, color: 'text-orange-600 bg-orange-50' },
    { label: 'Current Streak', value: `${data?.streak || 0} days`, icon: Flame, color: 'text-red-600 bg-red-50' },
  ];

  const difficultyData = data?.dsaByDifficulty
    ? Object.entries(data.dsaByDifficulty).map(([name, val]) => ({
        name, attempts: val.attempts, avgScore: val.avgScore,
      }))
    : [];

  const quickActions = [
    { label: 'Practice DSA', path: '/dsa', icon: Code2, color: 'bg-indigo-600' },
    { label: 'HR Interview', path: '/hr', icon: MessageSquare, color: 'bg-green-600' },
    { label: 'Analyze Resume', path: '/resume', icon: FileText, color: 'bg-orange-600' },
    { label: 'Generate Roadmap', path: '/roadmap', icon: Map, color: 'bg-purple-600' },
  ];

  const recentActivity = [
    ...(data?.recentDSAResults || []).slice(0, 3).map((r) => ({
      type: 'DSA', title: r.questionTitle, score: r.correctnessScore, date: r.submittedAt,
    })),
    ...(data?.recentHRResults || []).slice(0, 2).map((r) => ({
      type: 'HR', title: r.question?.slice(0, 50) + '...', score: r.overallScore, date: r.submittedAt,
    })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Track your interview preparation progress</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="!p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-lg ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{label}</p>
                <p className="text-xl font-bold text-gray-900">{value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Score Trend</h3>
          {data?.scoreHistory?.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={data.scoreHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} tickFormatter={(d) => d.slice(5)} />
                <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="dsaScore" stroke="#4f46e5" strokeWidth={2} name="DSA" dot={{ r: 4 }} />
                <Line type="monotone" dataKey="hrScore" stroke="#10b981" strokeWidth={2} name="HR" dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-gray-400">
              Complete practice sessions to see your score trend
            </div>
          )}
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Difficulty Breakdown</h3>
          {difficultyData.some((d) => d.attempts > 0) ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={difficultyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="attempts" fill="#4f46e5" name="Attempts" radius={[4, 4, 0, 0]} />
                <Bar dataKey="avgScore" fill="#10b981" name="Avg Score" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-gray-400">
              Start solving DSA problems to see difficulty breakdown
            </div>
          )}
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          {recentActivity.length > 0 ? (
            <div className="space-y-3">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded ${item.type === 'DSA' ? 'bg-indigo-100 text-indigo-700' : 'bg-green-100 text-green-700'}`}>
                      {item.type}
                    </span>
                    <span className="text-sm text-gray-700 truncate max-w-xs">{item.title}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-gray-900">{item.score}%</span>
                    <span className="text-xs text-gray-400">{new Date(item.date).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center py-8">No activity yet. Start practicing!</p>
          )}
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map(({ label, path, icon: Icon, color }) => (
              <button
                key={path}
                onClick={() => navigate(path)}
                className="flex flex-col items-center gap-2 p-4 rounded-lg border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50 transition-all duration-200"
              >
                <div className={`p-2 rounded-lg ${color}`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs font-medium text-gray-700 text-center">{label}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
