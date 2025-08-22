import { useState } from 'react';
import ModelSelector from '../components/ModelSelector';
import ParameterSlider from '../components/ParameterSlider';
import ThemeToggle from '../components/ThemeToggle';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function Home() {
  const [model, setModel] = useState('GPT-4');
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(1000);
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);

  const handleSubmit = () => {
    if (!prompt.trim()) return;
    const userMessage: Message = { role: 'user', content: prompt };
    const assistantResponse = `This is a dummy response for: ${prompt}`;
    const assistantMessage: Message = { role: 'assistant', content: assistantResponse };
    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setPrompt('');
  };

  const summary = messages
    .filter((m) => m.role === 'assistant')
    .map((m) => {
      const splits = m.content.split('. ').filter(Boolean);
      return splits[0] || m.content;
    });

  return (
    <div className="min-h-screen flex flex-col px-4 py-6">
      <header className="flex items-center justify-between p-6 bg-white dark:bg-gray-800 rounded-xl shadow mb-6">
        <h1 className="text-2xl font-semibold">
          AI&nbsp;Playground
        </h1>
        <ThemeToggle />
      </header>
      <main className="flex flex-1 gap-6 overflow-hidden">
        {/* Left sidebar */}
        <aside className="w-1/4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow overflow-y-auto">
          <ModelSelector
            model={model}
            setModel={setModel}
            models={['GPT-4', 'GPT-3.5', 'Custom']}
          />
          <div className="mt-6">
            <h3 className="font-medium mb-3 text-lg">Parameters</h3>
            <ParameterSlider
              label="Temperature"
              value={temperature}
              min={0}
              max={1}
              step={0.1}
              onChange={setTemperature}
              displayMin={0}
              displayMax={1}
            />
            <ParameterSlider
              label="Max Tokens"
              value={maxTokens}
              min={100}
              max={2000}
              step={50}
              onChange={setMaxTokens}
              displayMin={100}
              displayMax={2000}
            />
          </div>
        </aside>
        {/* Chat area */}
        <section className="flex-1 p-6 flex flex-col bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
          <div className="flex-1 overflow-y-auto space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl ${
                  msg.role === 'user' ? 'bg-gray-100 dark:bg-gray-700' : 'bg-gray-50 dark:bg-gray-600'
                } shadow-sm`}
              >
                <span className="font-semibold mr-2">{msg.role === 'user' ? 'Q:' : 'A:'}</span>
                {msg.content}
              </div>
            ))}
          </div>
          <div className="mt-4 flex">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              placeholder="Enter a prompt..."
              className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-l-md bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
            <button
              onClick={handleSubmit}
              className="px-6 py-3 border-l-0 rounded-r-md bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium shadow hover:from-blue-700 hover:to-indigo-700 transition"
            >
              Send
            </button>
          </div>
        </section>
        {/* Chat output panel */}
        <aside className="w-1/4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow overflow-y-auto">
          <h3 className="font-medium mb-3 text-lg">Chat Output</h3>
          <ul className="space-y-2">
            {summary.map((s, idx) => (
              <li key={idx} className="flex items-start">
                <span className="mr-2">{idx + 1}.</span>
                <span className="flex-1">{s}</span>
                <div className="ml-3 flex space-x-2">
                  <button
                    className="text-xs px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition"
                    onClick={() => {
                      const msg = messages.filter((m) => m.role === 'assistant')[idx];
                      if (msg) {
                        navigator.clipboard.writeText(msg.content);
                      }
                    }}
                    title="Copy response"
                  >
                    Copy
                  </button>
                  <button
                    className="text-xs px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition"
                    onClick={() => {
                      const msg = messages.filter((m) => m.role === 'assistant')[idx];
                      if (!msg) return;
                      const blob = new Blob([
                        JSON.stringify({ content: msg.content }, null, 2),
                      ], {
                        type: 'application/json',
                      });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'response.json';
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    title="Download JSON"
                  >
                    JSON
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </main>
    </div>
  );
}