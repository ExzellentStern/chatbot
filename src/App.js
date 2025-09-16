import React, { useState } from 'react';
import { GeminiService } from './api/client';

const geminiService = new GeminiService();

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    setLoading(true);

    const newMessages = [...messages, { text: input }];
  setMessages(newMessages);

   try {
    const botReply = await geminiService.generateResponse([{ text: input }]);
    setMessages([...newMessages, { text: botReply, isBot: true }]);
  } catch (error) {
    setMessages([...newMessages, { text: 'APIリクエストに失敗しました', isBot: true }]);
  }
  setInput('');
  setLoading(false);
  };

  return (
    <div className="App">
      <h1>Geminiチャットボット</h1>
      <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'left' }}>
        {messages.map((msg, idx) => (
  <div key={idx} style={{ margin: '8px 0' }}>
    <b>{msg.isBot ? 'Gemini' : 'あなた'}:</b> {msg.text}
  </div>
))}
        <div style={{ display: 'flex', marginTop: 16 }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            disabled={loading}
            style={{ flex: 1, padding: 8 }}
            placeholder="メッセージを入力"
          />
          <button onClick={sendMessage} disabled={loading || !input.trim()} style={{ marginLeft: 8 }}>
            送信
          </button>
        </div>
        {loading && <div>送信中...</div>}
      </div>
    </div>
  );
}

export default App;