import { useState, useEffect, useRef } from 'react';

const BOTS = ['Aisyah', 'Daniel', 'Mei Ling'];
const BOT_MESSAGES = [
  'Hi everyone! 👋',
  'Anyone finished the useEffect exercise?',
  'Remember to clean up your intervals 😄',
  'The cleanup function runs before the effect re-runs.',
  'useEffect with [] only runs once, on mount.',
  'My clock component finally works!',
  'Who is presenting tomorrow?',
  'Lunch break soon? 🍜',
];

// Helpers (outside the component, because they don't need state)
const randomItem = (list) => list[Math.floor(Math.random() * list.length)];
const timeNow = () => new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

function LiveChat() {
  const [messages, setMessages] = useState([
    { id: 0, sender: 'System', text: 'Welcome to the chat!', time: timeNow(), isMine: false },
  ]);
  const [draft, setDraft] = useState('');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [typingBot, setTypingBot] = useState(null);       // name of the bot that is typing, or null
  const [isUserTyping, setIsUserTyping] = useState(false);

  const nextId = useRef(1);     // counter for unique message ids (survives re-renders, no re-render on change)
  const listRef = useRef(null); // the scrollable message box

  const addMessage = (sender, text, isMine) => {
    const id = nextId.current;
    nextId.current += 1;
    setMessages(prev => [...prev, { id, sender, text, time: timeNow(), isMine }]);
  };

  // EFFECT 1 - Requirement 3: online/offline status (event listeners + cleanup)
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // EFFECT 2 - Requirements 1, 2, 5: auto-generate messages with a typing indicator first
  useEffect(() => {
    if (!isOnline) return; // offline = no new messages, no interval created

    let typingTimeout;

    const interval = setInterval(() => {
      const bot = randomItem(BOTS);
      setTypingBot(bot); // show "Aisyah is typing..."

      typingTimeout = setTimeout(() => {
        addMessage(bot, randomItem(BOT_MESSAGES), false);
        setTypingBot(null); // hide the typing indicator
      }, 1500);
    }, 4000);

    // Cleanup: runs on unmount AND before this effect re-runs (when isOnline changes)
    return () => {
      clearInterval(interval);
      clearTimeout(typingTimeout);
      setTypingBot(null);
      console.log('🧹 Chat cleanup: interval and typing timer cleared');
    };
  }, [isOnline]);

  // EFFECT 3 - Requirement 4: scroll to the bottom when messages (or the typing line) change
  useEffect(() => {
    const list = listRef.current;
    if (list) {
      list.scrollTop = list.scrollHeight;
    }
  }, [messages, typingBot]);

  // EFFECT 4 - Requirement 5: YOUR typing indicator, hidden 1s after you stop typing
  useEffect(() => {
    if (!draft) {
      setIsUserTyping(false);
      return;
    }

    setIsUserTyping(true);
    const timeout = setTimeout(() => setIsUserTyping(false), 1000);

    // Each keystroke cancels the previous timer, so it only fires after you STOP typing
    return () => clearTimeout(timeout);
  }, [draft]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!draft.trim() || !isOnline) return;
    addMessage('You', draft.trim(), true);
    setDraft('');
  };

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>Live Chat</h3>
        <span>{isOnline ? '🟢 Online' : '🔴 Offline'}</span>
      </div>

      {!isOnline && (
        <p style={{ color: '#e03131' }}>You are offline. New messages are paused.</p>
      )}

      <div
        ref={listRef}
        style={{ height: 300, overflowY: 'auto', border: '1px solid #ccc', borderRadius: 8, padding: 8 }}
      >
        {messages.map(msg => (
          <div
            key={msg.id}
            style={{ display: 'flex', justifyContent: msg.isMine ? 'flex-end' : 'flex-start', margin: '6px 0' }}
          >
            <div
              style={{
                maxWidth: '75%',
                padding: '6px 10px',
                borderRadius: 12,
                background: msg.isMine ? '#228be6' : 'rgba(128, 128, 128, 0.2)',
                color: msg.isMine ? 'white' : 'inherit',
              }}
            >
              {!msg.isMine && <strong style={{ fontSize: 12 }}>{msg.sender}</strong>}
              <div>{msg.text}</div>
              <small style={{ opacity: 0.7 }}>{msg.time}</small>
            </div>
          </div>
        ))}

        {typingBot && <p style={{ fontStyle: 'italic', opacity: 0.7 }}>{typingBot} is typing...</p>}
      </div>

      <form onSubmit={sendMessage} style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={isOnline ? 'Type a message...' : 'Offline - cannot send'}
          disabled={!isOnline}
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit" disabled={!isOnline}>Send</button>
      </form>

      <small style={{ visibility: isUserTyping ? 'visible' : 'hidden' }}>
        ✍️ You are typing... (others would see this)
      </small>
    </div>
  );
}

export default LiveChat;