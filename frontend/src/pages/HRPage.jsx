import { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Send, Loader2 } from 'lucide-react';
import { hrAPI } from '../api';
import { useToast } from '../context/ToastContext';
import Button from '../components/ui/Button';
import ScoreBar from '../components/ui/ScoreBar';
import InterviewTimer from '../components/InterviewTimer';

export default function HRPage() {
  const [categories, setCategories] = useState({});
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const recognitionRef = useRef(null);
  const toast = useToast();
  const autoSubmitRef = useRef(null);

  useEffect(() => {
    hrAPI.getQuestions()
      .then(({ data }) => {
        setCategories(data.categories);
        const firstCat = Object.keys(data.categories)[0];
        setActiveCategory(firstCat);
        if (data.categories[firstCat]?.length > 0) {
          setSelectedQuestion(data.categories[firstCat][0]);
        }
      })
      .catch(() => toast.error('Failed to load HR questions'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setAnswer((prev) => prev + transcript);
      };

      recognitionRef.current.onerror = () => {
        setIsRecording(false);
        toast.error('Speech recognition error');
      };

      recognitionRef.current.onend = () => setIsRecording(false);
    }
  }, []);

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      toast.error('Speech recognition not supported in this browser');
      return;
    }
    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      recognitionRef.current.start();
      setIsRecording(true);
      toast.info('Recording started...');
    }
  };

  const handleSubmit = async () => {
    if (!selectedQuestion) return;
    if (answer.trim().length < 100) {
      toast.error('Answer must be at least 100 characters');
      return;
    }
    setSubmitting(true);
    setFeedback(null);
    try {
      const { data } = await hrAPI.evaluate({ questionId: selectedQuestion.id, answer });
      setFeedback(data.feedback);
      toast.success('Answer evaluated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Evaluation failed');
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
        {/* Left Panel */}
        <div className="w-[280px] shrink-0 bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900 text-sm">Categories</h3>
          </div>
          <div className="flex-1 overflow-y-auto">
            {Object.entries(categories).map(([cat, questions]) => (
              <div key={cat}>
                <button
                  onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
                  className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors ${
                    activeCategory === cat ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {cat} ({questions.length})
                </button>
                {activeCategory === cat && (
                  <div className="border-l-2 border-indigo-200 ml-4">
                    {questions.map((q) => (
                      <button
                        key={q.id}
                        onClick={() => { setSelectedQuestion(q); setFeedback(null); setAnswer(''); }}
                        className={`w-full text-left px-4 py-2 text-xs transition-colors ${
                          selectedQuestion?.id === q.id ? 'text-indigo-700 bg-indigo-50' : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {q.question.slice(0, 60)}...
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Middle Panel */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          {selectedQuestion && (
            <>
              <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
                <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{selectedQuestion.category}</span>
                <h2 className="text-xl font-semibold text-gray-900 mt-3">{selectedQuestion.question}</h2>
              </div>
              <div className="flex-1 bg-white rounded-lg shadow-sm border border-gray-100 p-4 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-medium text-gray-700">Your Answer</label>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs ${answer.length >= 100 ? 'text-green-600' : 'text-gray-400'}`}>
                      {answer.length} / 100 min chars
                    </span>
                    <button
                      onClick={toggleRecording}
                      className={`p-2 rounded-lg transition-colors ${
                        isRecording ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                      title={isRecording ? 'Stop recording' : 'Start voice input'}
                    >
                      {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  className="flex-1 w-full border border-gray-200 rounded-lg p-4 text-sm leading-relaxed focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                  placeholder="Structure your answer using the STAR method (Situation, Task, Action, Result)..."
                />
                <div className="mt-3 flex justify-end">
                  <Button onClick={handleSubmit} loading={submitting}>
                    <Send className="w-4 h-4" /> Submit Answer
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right Panel */}
        <div className="w-[320px] shrink-0 bg-white rounded-lg shadow-sm border border-gray-100 overflow-y-auto">
          <div className="px-4 py-3 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900 text-sm">AI Feedback</h3>
          </div>
          <div className="p-4">
            {submitting ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mb-3" />
                <p className="text-sm text-gray-500">Evaluating your answer...</p>
              </div>
            ) : feedback ? (
              <div className="space-y-4 animate-slide-in">
                <ScoreBar label="Overall" score={feedback.overallScore} />
                <ScoreBar label="Communication" score={feedback.communicationScore} color="green" />
                <ScoreBar label="Relevance" score={feedback.relevanceScore} color="blue" />
                <ScoreBar label="STAR Method" score={feedback.starMethodScore} color="orange" />
                {feedback.starBreakdown && (
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-gray-700">STAR Breakdown</p>
                    {Object.entries(feedback.starBreakdown).map(([key, val]) => (
                      <div key={key} className="bg-gray-50 rounded-lg p-2.5">
                        <p className="text-xs font-medium text-indigo-600 capitalize">{key}</p>
                        <p className="text-xs text-gray-600 mt-0.5">{val}</p>
                      </div>
                    ))}
                  </div>
                )}
                {feedback.strengths?.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-green-700 mb-1">Strengths</p>
                    {feedback.strengths.map((s, i) => (
                      <p key={i} className="text-sm text-gray-600">✓ {s}</p>
                    ))}
                  </div>
                )}
                {feedback.improvements?.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-orange-700 mb-1">Improvements</p>
                    {feedback.improvements.map((s, i) => (
                      <p key={i} className="text-sm text-gray-600">→ {s}</p>
                    ))}
                  </div>
                )}
                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-xs font-medium text-blue-700 mb-1">Improved Answer</p>
                  <p className="text-sm text-gray-700">{feedback.improvedAnswer}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-sm text-gray-600">{feedback.overallFeedback}</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400">
                <Send className="w-8 h-8 mx-auto mb-3 opacity-50" />
                <p className="text-sm">Submit your answer to get AI feedback</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
