import { useState, useEffect } from 'react';
import { Eye, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { historyAPI } from '../api';
import { useToast } from '../context/ToastContext';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import CodeEditor from '../components/CodeEditor';
import ScoreBar from '../components/ui/ScoreBar';
import { SkeletonCard } from '../components/ui/Skeleton';

export default function HistoryPage() {
  const [tab, setTab] = useState('dsa');
  const [results, setResults] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [detail, setDetail] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [filters, setFilters] = useState({ difficulty: '', minScore: '', maxScore: '', startDate: '', endDate: '' });
  const [showFilters, setShowFilters] = useState(false);
  const toast = useToast();

  const fetchData = async (page = 1) => {
    setLoading(true);
    try {
      const params = { page, limit: 10, ...filters };
      Object.keys(params).forEach((k) => !params[k] && delete params[k]);
      const api = tab === 'dsa' ? historyAPI.getDSA : historyAPI.getHR;
      const { data } = await api(params);
      setResults(data.results);
      setPagination(data.pagination);
    } catch {
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(1); }, [tab]);

  const viewDetail = async (id) => {
    try {
      const api = tab === 'dsa' ? historyAPI.getDSADetail : historyAPI.getHRDetail;
      const { data } = await api(id);
      setDetail(data);
      setDetailOpen(true);
    } catch {
      toast.error('Failed to load details');
    }
  };

  const applyFilters = () => fetchData(1);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">History</h1>
          <p className="text-gray-500 mt-1">Review your past attempts and feedback</p>
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50"
        >
          <Filter className="w-4 h-4" /> Filters
        </button>
      </div>

      <div className="flex gap-2">
        {['dsa', 'hr'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              tab === t ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {t === 'dsa' ? 'DSA History' : 'HR History'}
          </button>
        ))}
      </div>

      {showFilters && (
        <Card className="!p-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {tab === 'dsa' && (
              <select
                value={filters.difficulty}
                onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
                className="px-3 py-2 text-sm border border-gray-200 rounded-lg"
              >
                <option value="">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            )}
            <input type="number" placeholder="Min Score" value={filters.minScore}
              onChange={(e) => setFilters({ ...filters, minScore: e.target.value })}
              className="px-3 py-2 text-sm border border-gray-200 rounded-lg" />
            <input type="number" placeholder="Max Score" value={filters.maxScore}
              onChange={(e) => setFilters({ ...filters, maxScore: e.target.value })}
              className="px-3 py-2 text-sm border border-gray-200 rounded-lg" />
            <input type="date" value={filters.startDate}
              onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
              className="px-3 py-2 text-sm border border-gray-200 rounded-lg" />
            <input type="date" value={filters.endDate}
              onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
              className="px-3 py-2 text-sm border border-gray-200 rounded-lg" />
          </div>
          <Button onClick={applyFilters} size="sm" className="mt-3">Apply Filters</Button>
        </Card>
      )}

      {loading ? (
        <div className="space-y-3">{[...Array(3)].map((_, i) => <SkeletonCard key={i} />)}</div>
      ) : results.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-gray-400">No {tab === 'dsa' ? 'DSA' : 'HR'} attempts yet</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {results.map((item) => (
            <Card key={item.id} className="!p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  {tab === 'dsa' ? (
                    <>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-gray-900 truncate">{item.questionTitle}</span>
                        <Badge difficulty={item.difficulty}>{item.difficulty}</Badge>
                      </div>
                      <div className="flex gap-4 text-xs text-gray-500">
                        <span>{item.language}</span>
                        <span>Score: {item.correctnessScore}%</span>
                        <span>Quality: {item.codeQualityScore}%</span>
                        <span>{item.timeComplexity}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="font-medium text-gray-900 truncate">{item.question}</p>
                      <div className="flex gap-4 text-xs text-gray-500 mt-1">
                        <span>Overall: {item.overallScore}%</span>
                        <span>Communication: {item.communicationScore}%</span>
                      </div>
                    </>
                  )}
                  <p className="text-xs text-gray-400 mt-1">{new Date(item.submittedAt).toLocaleString()}</p>
                </div>
                <Button variant="secondary" size="sm" onClick={() => viewDetail(item.id)}>
                  <Eye className="w-4 h-4" /> Details
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {pagination.pages > 1 && (
        <div className="flex items-center justify-center gap-4">
          <Button variant="secondary" size="sm" disabled={pagination.page <= 1}
            onClick={() => fetchData(pagination.page - 1)}>
            <ChevronLeft className="w-4 h-4" /> Previous
          </Button>
          <span className="text-sm text-gray-500">Page {pagination.page} of {pagination.pages}</span>
          <Button variant="secondary" size="sm" disabled={pagination.page >= pagination.pages}
            onClick={() => fetchData(pagination.page + 1)}>
            Next <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}

      <Modal isOpen={detailOpen} onClose={() => setDetailOpen(false)} title="Attempt Details" size="xl">
        {detail && tab === 'dsa' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <h3 className="font-semibold text-lg">{detail.questionTitle}</h3>
              <Badge difficulty={detail.difficulty}>{detail.difficulty}</Badge>
            </div>
            {detail.feedback && (
              <div className="grid grid-cols-2 gap-4">
                <ScoreBar label="Correctness" score={detail.feedback.correctnessScore} />
                <ScoreBar label="Code Quality" score={detail.feedback.codeQualityScore} color="green" />
              </div>
            )}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Code ({detail.language})</p>
              <CodeEditor value={detail.code} language={detail.language} readOnly height="250px" />
            </div>
            {detail.feedback && (
              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <p className="text-sm"><strong>Time:</strong> {detail.feedback.timeComplexity} · <strong>Space:</strong> {detail.feedback.spaceComplexity}</p>
                <p className="text-sm text-gray-600">{detail.feedback.overallFeedback}</p>
              </div>
            )}
            {detail.executionResult && (
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm font-medium mb-1">Execution: {detail.executionResult.status}</p>
                {detail.executionResult.stdout && <pre className="text-xs text-green-700">{detail.executionResult.stdout}</pre>}
              </div>
            )}
          </div>
        )}
        {detail && tab === 'hr' && (
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">{detail.question}</h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Your Answer</p>
              <p className="text-sm text-gray-600 whitespace-pre-wrap">{detail.answer}</p>
            </div>
            {detail.feedback && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <ScoreBar label="Overall" score={detail.feedback.overallScore} />
                  <ScoreBar label="STAR Method" score={detail.feedback.starMethodScore} color="orange" />
                </div>
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-blue-700 mb-1">Improved Answer</p>
                  <p className="text-sm text-gray-700">{detail.feedback.improvedAnswer}</p>
                </div>
                <p className="text-sm text-gray-600">{detail.feedback.overallFeedback}</p>
              </>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
