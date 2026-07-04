import { useState, useEffect, useRef, useCallback } from 'react';
import { CheckCircle, Play, Send, Loader2 } from 'lucide-react';
import { dsaAPI } from '../api';
import { LANGUAGES } from '../constants';
import { useToast } from '../context/ToastContext';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import ScoreBar from '../components/ui/ScoreBar';
import CodeEditor from '../components/CodeEditor';
import InterviewTimer from '../components/InterviewTimer';

export default function DSAPage() {
  const [questions, setQuestions] = useState([]);
  const [attemptedIds, setAttemptedIds] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [testInput, setTestInput] = useState('');
  const [executionResult, setExecutionResult] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const toast = useToast();
  const autoSubmitRef = useRef(null);

  useEffect(() => {
    dsaAPI.getQuestions()
      .then(({ data }) => {
        setQuestions(data.questions);
        setAttemptedIds(data.attemptedIds);
        if (data.questions.length > 0) {
          selectQuestion(data.questions[0].id, data.questions);
        }
      })
      .catch(() => toast.error('Failed to load questions'))
      .finally(() => setLoading(false));
  }, []);

  const selectQuestion = useCallback(async (id, qList) => {
    setSelectedId(id);
    setFeedback(null);
    setExecutionResult(null);
    try {
      const { data } = await dsaAPI.getQuestion(id);
      setSelectedQuestion(data);
      setCode(data.starterCode?.[language] || '');
      setTestInput(data.testCases?.[0]?.input || '');
    } catch {
      const q = (qList || questions).find((x) => x.id === id);
      if (q) {
        setSelectedQuestion(q);
        setCode(q.starterCode?.[language] || '');
        setTestInput(q.testCases?.[0]?.input || '');
      }
    }
  }, [language, questions]);

  useEffect(() => {
    if (selectedQuestion?.starterCode) {
      setCode(selectedQuestion.starterCode[language] || '');
    }
  }, [language]);

  const handleRun = async () => {
    setRunning(true);
    setExecutionResult(null);
    try {
      const { data } = await dsaAPI.runCode({ code, language, input: testInput });
      setExecutionResult(data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Code execution failed');
    } finally {
      setRunning(false);
    }
  };

  const handleSubmit = async () => {
    if (!selectedId) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const { data } = await dsaAPI.submit({ questionId: selectedId, code, language });
      setFeedback(data.feedback);
      if (data.executionResult) setExecutionResult(data.executionResult);
      setAttemptedIds((prev) => [...new Set([...prev, selectedId])]);
      toast.success('Solution submitted successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  autoSubmitRef.current = handleSubmit;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col">
      <InterviewTimer
        onTimeout={() => toast.warning('Time is up! Auto-submitting...')}
        autoSubmitRef={autoSubmitRef}
      />
      <div className="flex-1 flex gap-4 min-h-0">

        {/* Left Panel - Question List */}
        <div className="w-62.5 shrink-0 bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-col" style={{ minHeight: "500px" }}>
          <div className="px-4 py-3 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900 text-sm">Problems ({questions.length})</h3>
          </div>
          <div className="flex-1 overflow-y-auto">
            {questions.map((q) => (
              <button
                key={q.id}
                onClick={() => selectQuestion(q.id)}
                className={`w-full text-left px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors ${
                  selectedId === q.id ? 'bg-indigo-50 border-l-2 border-l-indigo-600' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm text-gray-800 truncate">{q.title}</span>
                  {attemptedIds.includes(q.id) && (
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                  )}
                </div>
                <Badge difficulty={q.difficulty} className="mt-1">{q.difficulty}</Badge>
              </button>
            ))}
          </div>
        </div>

        {/* Middle Panel - Question + Editor */}
        <div className="flex-1 flex flex-col min-w-0 gap-3 overflow-visible pb-4">
          {selectedQuestion && (
            <>
              {/* Question Description */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-5">
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-lg font-semibold text-gray-900">{selectedQuestion.title}</h2>
                  <Badge difficulty={selectedQuestion.difficulty}>{selectedQuestion.difficulty}</Badge>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{selectedQuestion.description}</p>
                {selectedQuestion.examples?.map((ex, i) => (
                  <div key={i} className="bg-gray-50 rounded-lg p-3 mb-2 text-sm">
                    <p><strong>Input:</strong> {ex.input}</p>
                    <p><strong>Output:</strong> {ex.output}</p>
                    {ex.explanation && (
                      <p className="text-gray-500 mt-1">{ex.explanation}</p>
                    )}
                  </div>
                ))}
                <div className="text-xs text-gray-500">
                  <strong>Constraints:</strong> {selectedQuestion.constraints?.join(' · ')}
                </div>
              </div>

              {/* Code Editor Section */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-100">
                {/* Sticky toolbar with language selector and buttons */}
                <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100 sticky top-0 bg-white z-10">
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l.value} value={l.value}>{l.label}</option>
                    ))}
                  </select>
                  <div className="flex gap-2">
                    <Button variant="secondary" onClick={handleRun} loading={running} size="sm">
                      <Play className="w-4 h-4" /> Run Code
                    </Button>
                    <Button onClick={handleSubmit} loading={submitting} size="sm">
                      <Send className="w-4 h-4" /> Submit Solution
                    </Button>
                  </div>
                </div>

                {/* Monaco Editor - taller height */}
                <CodeEditor
                  value={code}
                  onChange={setCode}
                  language={language}
                  height="420px"
                />
              </div>

              {/* Test Input + Execution Output */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Test Input</label>
                  <textarea
                    value={testInput}
                    onChange={(e) => setTestInput(e.target.value)}
                    className="w-full h-24 text-sm font-mono border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                    placeholder="Enter test input..."
                  />
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Execution Output</label>
                  {executionResult ? (
                    <div className="text-sm font-mono space-y-1">
                      <p>
                        <span className="text-gray-500">Status:</span>{' '}
                        <span className={`font-medium ${executionResult.status?.includes('Accepted') ? 'text-green-600' : 'text-red-600'}`}>
                          {executionResult.status}
                        </span>
                      </p>
                      <p><span className="text-gray-500">Time:</span> {executionResult.time}</p>
                      <p><span className="text-gray-500">Memory:</span> {executionResult.memory}</p>
                      {executionResult.stdout && (
                        <pre className="bg-gray-50 p-2 rounded mt-2 text-green-700 whitespace-pre-wrap overflow-x-auto">
                          {executionResult.stdout}
                        </pre>
                      )}
                      {executionResult.stderr && (
                        <pre className="bg-red-50 p-2 rounded mt-2 text-red-700 whitespace-pre-wrap overflow-x-auto">
                          {executionResult.stderr}
                        </pre>
                      )}
                    </div>
                  ) : (
                    <p className="text-gray-400 text-sm">Run your code to see output</p>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right Panel - AI Feedback */}
        <div className="w-[320px] shrink-0 bg-white rounded-lg shadow-sm border border-gray-100 overflow-y-auto">
          <div className="px-4 py-3 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900 text-sm">AI Feedback</h3>
          </div>
          <div className="p-4">
            {submitting ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mb-3" />
                <p className="text-sm text-gray-500">Analyzing your code...</p>
              </div>
            ) : feedback ? (
              <div className="space-y-4 animate-slide-in">
                <ScoreBar label="Correctness" score={feedback.correctnessScore} />
                <ScoreBar label="Code Quality" score={feedback.codeQualityScore} color="green" />

                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-1 font-medium">Complexity</p>
                  <p className="text-sm"><strong>Time:</strong> {feedback.timeComplexity}</p>
                  <p className="text-sm"><strong>Space:</strong> {feedback.spaceComplexity}</p>
                </div>

                {feedback.strengths?.length > 0 && (
                  <div className="bg-green-50 rounded-lg p-3">
                    <p className="text-xs font-medium text-green-700 mb-2">✅ Strengths</p>
                    <ul className="space-y-1">
                      {feedback.strengths.map((s, i) => (
                        <li key={i} className="text-sm text-gray-600 flex gap-2">
                          <span className="text-green-500 shrink-0">✓</span>{s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {feedback.improvements?.length > 0 && (
                  <div className="bg-orange-50 rounded-lg p-3">
                    <p className="text-xs font-medium text-orange-700 mb-2">⚠️ Improvements</p>
                    <ul className="space-y-1">
                      {feedback.improvements.map((s, i) => (
                        <li key={i} className="text-sm text-gray-600 flex gap-2">
                          <span className="text-orange-500 shrink-0">→</span>{s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-xs font-medium text-blue-700 mb-1">💡 Better Approach</p>
                  <p className="text-sm text-gray-700">{feedback.betterApproach}</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs font-medium text-gray-700 mb-1">📝 Overall Feedback</p>
                  <p className="text-sm text-gray-600">{feedback.overallFeedback}</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400">
                <Send className="w-8 h-8 mx-auto mb-3 opacity-50" />
                <p className="text-sm">Submit your solution to get AI-powered feedback</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}