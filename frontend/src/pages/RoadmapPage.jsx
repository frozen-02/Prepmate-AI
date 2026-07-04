import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Download, Loader2, MapPin } from 'lucide-react';
import { roadmapAPI } from '../api';
import { TARGET_ROLES, COMMON_SKILLS, TIMELINE_OPTIONS } from '../constants';
import { useToast } from '../context/ToastContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function RoadmapPage() {
  const [targetRole, setTargetRole] = useState('');
  const [currentSkills, setCurrentSkills] = useState([]);
  const [experienceLevel, setExperienceLevel] = useState('Fresher');
  const [timelineWeeks, setTimelineWeeks] = useState(8);
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);
  const [expandedWeeks, setExpandedWeeks] = useState({});
  const toast = useToast();

  const toggleSkill = (skill) => {
    setCurrentSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const toggleWeek = (weekNum) => {
    setExpandedWeeks((prev) => ({ ...prev, [weekNum]: !prev[weekNum] }));
  };

  const handleGenerate = async () => {
    if (!targetRole) { toast.error('Please select a target role'); return; }
    setLoading(true);
    try {
      const { data } = await roadmapAPI.generate({
        targetRole, currentSkills, experienceLevel, timelineWeeks,
      });
      setRoadmap(data);
      setExpandedWeeks({ 1: true });
      toast.success('Roadmap generated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate roadmap');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    const content = document.getElementById('roadmap-content');
    if (!content) return;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html><head><title>${roadmap.title}</title>
      <style>body{font-family:Inter,sans-serif;padding:40px;color:#333}
      h1{color:#4f46e5}h2{color:#4338ca;margin-top:24px}
      .week{border:1px solid #e5e7eb;border-radius:8px;padding:16px;margin:12px 0}
      .tag{display:inline-block;background:#eef2ff;color:#4338ca;padding:2px 8px;border-radius:4px;margin:2px;font-size:12px}
      </style></head><body>${content.innerHTML}</body></html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Learning Roadmap</h1>
        <p className="text-gray-500 mt-1">Generate a personalized preparation plan</p>
      </div>

      <Card>
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Target Role</label>
            <div className="flex flex-wrap gap-2">
              {TARGET_ROLES.map((role) => (
                <button
                  key={role}
                  onClick={() => setTargetRole(role)}
                  className={`px-3 py-1.5 text-sm rounded-lg border transition-all ${
                    targetRole === role ? 'bg-indigo-600 text-white border-indigo-600' : 'border-gray-200 text-gray-600 hover:border-indigo-300'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Current Skills</label>
            <div className="flex flex-wrap gap-2">
              {COMMON_SKILLS.map((skill) => (
                <button
                  key={skill}
                  onClick={() => toggleSkill(skill)}
                  className={`px-3 py-1.5 text-sm rounded-lg border transition-all ${
                    currentSkills.includes(skill) ? 'bg-green-100 text-green-700 border-green-300' : 'border-gray-200 text-gray-600 hover:border-green-300'
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
              >
                {['Fresher', 'Junior', 'Mid', 'Senior'].map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Timeline</label>
              <div className="flex gap-2">
                {TIMELINE_OPTIONS.map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => setTimelineWeeks(value)}
                    className={`flex-1 py-2.5 text-sm rounded-lg border transition-all ${
                      timelineWeeks === value ? 'bg-indigo-600 text-white border-indigo-600' : 'border-gray-200 text-gray-600'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Button onClick={handleGenerate} loading={loading} className="w-full" size="lg">
            Generate Roadmap
          </Button>
        </div>
      </Card>

      {roadmap && (
        <div id="roadmap-content" className="space-y-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{roadmap.title}</h2>
              <p className="text-sm text-gray-500">{roadmap.totalWeeks} weeks · {targetRole}</p>
            </div>
            <Button variant="secondary" onClick={handleDownloadPDF} size="sm">
              <Download className="w-4 h-4" /> Download as PDF
            </Button>
          </div>

          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-indigo-200" />
            {roadmap.weeks?.map((week) => (
              <div key={week.weekNumber} className="relative pl-14 pb-6">
                <div className="absolute left-4 w-5 h-5 bg-indigo-600 rounded-full border-4 border-white shadow-sm flex items-center justify-center">
                  <span className="text-[8px] text-white font-bold">{week.weekNumber}</span>
                </div>
                <Card className="!p-4">
                  <button
                    onClick={() => toggleWeek(week.weekNumber)}
                    className="w-full flex items-center justify-between"
                  >
                    <div className="text-left">
                      <h3 className="font-semibold text-gray-900">Week {week.weekNumber}: {week.theme}</h3>
                      <p className="text-xs text-gray-500 mt-0.5">{week.estimatedHours}h estimated</p>
                    </div>
                    {expandedWeeks[week.weekNumber] ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                  {expandedWeeks[week.weekNumber] && (
                    <div className="mt-4 space-y-3 animate-fade-in">
                      <div>
                        <p className="text-xs font-medium text-gray-500 mb-1">Topics</p>
                        <div className="flex flex-wrap gap-1.5">
                          {week.topics?.map((t, i) => (
                            <span key={i} className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-xs rounded">{t}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-500 mb-1">Goals</p>
                        <ul className="space-y-1">
                          {week.goals?.map((g, i) => (
                            <li key={i} className="text-sm text-gray-600 flex gap-2"><MapPin className="w-3 h-3 text-indigo-500 mt-0.5 shrink-0" />{g}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-500 mb-1">Resources</p>
                        {week.resources?.map((r, i) => (
                          <a
                            key={i}
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-700 py-1"
                          >
                            <ExternalLink className="w-3 h-3" />
                            {r.title}
                            <span className="text-xs text-gray-400">({r.type})</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              </div>
            ))}
          </div>

          {roadmap.milestones?.length > 0 && (
            <Card>
              <h3 className="font-semibold text-gray-900 mb-3">Milestones</h3>
              <ul className="space-y-2">
                {roadmap.milestones.map((m, i) => (
                  <li key={i} className="text-sm text-gray-600 flex gap-2">
                    <span className="w-6 h-6 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</span>
                    {m}
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {roadmap.tips?.length > 0 && (
            <Card>
              <h3 className="font-semibold text-gray-900 mb-3">Tips</h3>
              <ul className="space-y-2">
                {roadmap.tips.map((t, i) => (
                  <li key={i} className="text-sm text-gray-600">💡 {t}</li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
