import { useState, useEffect } from 'react';
import MDEditor from '@uiw/react-md-editor';
import { Save, Download, FileText } from 'lucide-react';
import { saveAs } from 'file-saver';

const STORAGE_KEY = 'markdown-content';

export default function App() {
  const [value, setValue] = useState<string>('# Welcome to Markdown Editor\n\nStart typing...');
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setValue(saved);
  }, []);

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, value || '');
    alert('Saved to local storage!');
  };

  const handleExportMd = () => {
    const blob = new Blob([value || ''], { type: 'text/markdown;charset=utf-8' });
    saveAs(blob, 'document.md');
  };

  const handleExportHtml = () => {
    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Exported Document</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; }
    pre { background: #f4f4f4; padding: 10px; border-radius: 4px; }
    code { background: #f4f4f4; padding: 2px 6px; border-radius: 3px; }
  </style>
</head>
<body>
${value}
</body>
</html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    saveAs(blob, 'document.html');
  };

  return (
    <div className="min-h-screen bg-gray-50" data-color-mode={isDark ? 'dark' : 'light'}>
      <div className="max-w-7xl mx-auto p-4">
        <div className="flex justify-between items-center mb-4 bg-white p-4 rounded-lg shadow">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <FileText /> Markdown Editor
          </h1>
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center gap-2"
            >
              <Save size={18} /> Save
            </button>
            <button
              onClick={handleExportMd}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center gap-2"
            >
              <Download size={18} /> MD
            </button>
            <button
              onClick={handleExportHtml}
              className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 flex items-center gap-2"
            >
              <Download size={18} /> HTML
            </button>
            <button
              onClick={() => setIsDark(!isDark)}
              className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
            >
              {isDark ? '☀️' : '🌙'}
            </button>
          </div>
        </div>

        <MDEditor
          value={value}
          onChange={(val) => setValue(val || '')}
          height={600}
          preview="live"
        />

        <div className="mt-4 p-4 bg-white rounded-lg shadow">
          <p className="text-sm text-gray-600">
            <strong>Tips:</strong> Your content is auto-saved to local storage.
            Use Ctrl+S to save manually. Supports GitHub Flavored Markdown.
          </p>
        </div>
      </div>
    </div>
  );
}
