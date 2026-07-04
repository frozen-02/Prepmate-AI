import { useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';

export default function CodeEditor({ value, onChange, language, readOnly = false, height = '500px' }) {
  const editorRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ height, minHeight: height, display: 'block' }}>
      <Editor
        height={height}
        language={language === 'cpp' ? 'cpp' : language}
        value={value}
        onChange={onChange}
        theme="vs-dark"
        onMount={(editor) => {
          editorRef.current = editor;
          setTimeout(() => {
            editor.layout();
            window.dispatchEvent(new Event('resize'));
          }, 100);
        }}
        options={{
          fontSize: 14,
          minimap: { enabled: false },
          readOnly,
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          wordWrap: 'on',
        }}
      />
    </div>
  );
}