import { useState, useCallback } from 'react';
import { Upload, FileText, Loader2, CheckCircle } from 'lucide-react';
import { resumeAPI } from '../api';
import { TARGET_ROLES, MAX_PDF_SIZE } from '../constants';
import { useToast } from '../context/ToastContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function ResumePage() {
  const [targetRole, setTargetRole] = useState('');
  const [file, setFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [analysis, setAnalysis] = useState(null);
  const toast = useToast();

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile?.type === 'application/pdf') {
      if (droppedFile.size > MAX_PDF_SIZE) {
        toast.error('File size exceeds 5MB limit');
        return;
      }
      setFile(droppedFile);
    } else {
      toast.error('Please upload a PDF file');
    }
  }, []);

  const handleFileSelect = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      if (selected.size > MAX_PDF_SIZE) {
        toast.error('File size exceeds 5MB limit');
        return;
      }
      setFile(selected);
    }
  };

  const handleAnalyze = async () => {
    if (!file) { toast.error('Please upload a PDF resume'); return; }
    if (!targetRole) { toast.error('Please select a target role'); return; }

    setUploading(true);
    setProgress(0);
    setAnalysis(null);

    const interval = setInterval(() => {
      setProgress((p) => Math.min(p + 10, 90));
    }, 500);

    try {
      const formData = new FormData();
      formData.append('resume', file);
      formData.append('targetRole', targetRole);
      const { data } = await resumeAPI.analyze(formData);
      setAnalysis(data.analysis);
      setProgress(100);
      toast.success('Resume analyzed successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Analysis failed');
    } finally {
      clearInterval(interval);
      setUploading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Resume Analyzer</h1>
        <p className="text-gray-500 mt-1">Upload your resume and get AI-powered analysis</p>
      </div>

      <Card>
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Target Role</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {TARGET_ROLES.map((role) => (
                <button
                  key={role}
                  onClick={() => setTargetRole(role)}
                  className={`px-3 py-1.5 text-sm rounded-lg border transition-all duration-200 ${
                    targetRole === role
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="Or type a custom role..."
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
            />
          </div>

          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragOver ? 'border-indigo-400 bg-indigo-50' : 'border-gray-300 hover:border-indigo-300'
            }`}
          >
            {file ? (
              <div className="flex items-center justify-center gap-3">
                <FileText className="w-8 h-8 text-indigo-600" />
                <div className="text-left">
                  <p className="font-medium text-gray-900">{file.name}</p>
                  <p className="text-sm text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
                <button onClick={() => setFile(null)} className="text-sm text-red-500 hover:text-red-700 ml-4">
                  Remove
                </button>
              </div>
            ) : (
              <>
                <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 mb-1">Drag and drop your PDF resume here</p>
                <p className="text-sm text-gray-400 mb-3">Max file size: 5MB</p>
                <label className="inline-block">
                  <input type="file" accept=".pdf" onChange={handleFileSelect} className="hidden" />
                  <span className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg cursor-pointer hover:bg-indigo-700 transition-colors">
                    Browse Files
                  </span>
                </label>
              </>
            )}
          </div>

          {uploading && (
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div className="bg-indigo-600 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
          )}

          <Button onClick={handleAnalyze} loading={uploading} className="w-full" size="lg" disabled={!file || !targetRole}>
            {uploading ? 'Analyzing Resume...' : 'Analyze Resume'}
          </Button>
        </div>
      </Card>

      {analysis && (
        <div className="space-y-6 animate-fade-in">
          <Card className="text-center">
            <div className="relative inline-flex items-center justify-center w-32 h-32">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="56" stroke="#e5e7eb" strokeWidth="8" fill="none" />
                <circle
                  cx="64" cy="64" r="56"
                  stroke={analysis.matchScore >= 70 ? '#10b981' : analysis.matchScore >= 40 ? '#f59e0b' : '#ef4444'}
                  strokeWidth="8" fill="none"
                  strokeDasharray={`${(analysis.matchScore / 100) * 351.86} 351.86`}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute text-3xl font-bold text-gray-900">{analysis.matchScore}%</span>
            </div>
            <p className="text-lg font-semibold text-gray-900 mt-2">Match Score</p>
            <p className="text-sm text-gray-500">Experience Level: {analysis.experienceLevel}</p>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <h3 className="font-semibold text-gray-900 mb-3">Skills Found</h3>
              <div className="flex flex-wrap gap-2">
                {analysis.extractedSkills?.map((skill, i) => (
                  <span key={i} className="px-2.5 py-1 bg-green-100 text-green-700 text-xs rounded-full">{skill}</span>
                ))}
              </div>
            </Card>
            <Card>
              <h3 className="font-semibold text-gray-900 mb-3">Missing Skills</h3>
              <div className="flex flex-wrap gap-2">
                {analysis.missingSkills?.map((skill, i) => (
                  <span key={i} className="px-2.5 py-1 bg-red-100 text-red-700 text-xs rounded-full">{skill}</span>
                ))}
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <h3 className="font-semibold text-green-700 mb-3">Strengths</h3>
              <ul className="space-y-2">
                {analysis.strengths?.map((s, i) => (
                  <li key={i} className="text-sm text-gray-600 flex gap-2"><CheckCircle className="w-4 h-4 text-green-500 shrink-0" />{s}</li>
                ))}
              </ul>
            </Card>
            <Card>
              <h3 className="font-semibold text-red-700 mb-3">Weaknesses</h3>
              <ul className="space-y-2">
                {analysis.weaknesses?.map((s, i) => (
                  <li key={i} className="text-sm text-gray-600 flex gap-2"><span className="text-red-500">✗</span>{s}</li>
                ))}
              </ul>
            </Card>
          </div>

          <Card>
            <h3 className="font-semibold text-gray-900 mb-3">Suggestions</h3>
            <ol className="space-y-2 list-decimal list-inside">
              {analysis.suggestions?.map((s, i) => (
                <li key={i} className="text-sm text-gray-600">{s}</li>
              ))}
            </ol>
          </Card>

          <Card>
            <h3 className="font-semibold text-gray-900 mb-3">Overall Feedback</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{analysis.overallFeedback}</p>
          </Card>
        </div>
      )}
    </div>
  );
}
