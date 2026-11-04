import { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'systemMonitor';
const HISTORY_LENGTH = 20; // keep the last 20 readings per metric

const METRICS = {
  cpu: { label: 'CPU', unit: '%', max: 100, threshold: 80 },
  memory: { label: 'Memory', unit: '%', max: 100, threshold: 85 },
  network: { label: 'Network', unit: ' Mbps', max: 120, threshold: 90 },
};

// Fake reading: move up or down a random amount from the last value, staying between min and max
const randomWalk = (last, step, max) => {
  const next = last + (Math.random() * 2 - 1) * step;
  return Math.round(Math.min(max, Math.max(0, next)));
};

// Add a reading and keep only the newest HISTORY_LENGTH
const addReading = (history, value) => [...history, value].slice(-HISTORY_LENGTH);

// Requirement 5: read saved data from localStorage (safely)
const loadSaved = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {}; // saved data was broken -> start fresh
  }
};

// Colour depends on how close we are to the threshold
const getColor = (value, threshold) => {
  if (value > threshold) return '#e03131';          // red: over the limit
  if (value > threshold * 0.75) return '#f08c00';   // orange: getting close
  return '#2f9e44';                                  // green: fine
};

function SystemMonitor() {
  // useState(loadSaved) - passing the FUNCTION means it only runs once (lazy initial state)
  const [saved] = useState(loadSaved);

  const [cpu, setCpu] = useState(saved.cpu || [35]);
  const [memory, setMemory] = useState(saved.memory || [55]);
  const [network, setNetwork] = useState(saved.network || [40]);
  const [alerts, setAlerts] = useState(saved.alerts || []);
  const [isPaused, setIsPaused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(document.hidden);

  // Remembers if each metric was ALREADY over its limit, so we alert once per spike, not every second
  const wasOver = useRef({ cpu: false, memory: false, network: false });

  const isRunning = !isPaused && !isTabHidden;

  // Latest value = last item in each history array
  const cpuNow = cpu.at(-1);
  const memoryNow = memory.at(-1);
  const networkNow = network.at(-1);

  // EFFECT 1 - CPU: updates every 1 second
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setCpu(prev => addReading(prev, randomWalk(prev.at(-1), 15, 100)));
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  // EFFECT 2 - Memory: changes slowly, every 2 seconds
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setMemory(prev => addReading(prev, randomWalk(prev.at(-1), 6, 100)));
    }, 2000);
    return () => clearInterval(interval);
  }, [isRunning]);

  // EFFECT 3 - Network: updates every 1.5 seconds
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setNetwork(prev => addReading(prev, randomWalk(prev.at(-1), 25, 120)));
    }, 1500);
    return () => clearInterval(interval);
  }, [isRunning]);

  // EFFECT 4 - Event listener: pause automatically when you switch to another browser tab
  useEffect(() => {
    const handleVisibilityChange = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // EFFECT 5 - Requirement 4: alert when a metric crosses its threshold
  useEffect(() => {
    const values = { cpu: cpuNow, memory: memoryNow, network: networkNow };

    Object.keys(METRICS).forEach(key => {
      const { label, unit, threshold } = METRICS[key];
      const isOver = values[key] > threshold;

      if (isOver && !wasOver.current[key]) {
        const alert = {
          id: `${Date.now()}-${key}`,
          message: `${label} at ${values[key]}${unit} (limit ${threshold}${unit})`,
          time: new Date().toLocaleTimeString(),
        };
        setAlerts(prev => [alert, ...prev].slice(0, 10)); // newest first, keep 10
      }

      wasOver.current[key] = isOver;
    });
  }, [cpuNow, memoryNow, networkNow]);

  // EFFECT 6 - Requirement 5: save to localStorage whenever the data changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cpu, memory, network, alerts }));
  }, [cpu, memory, network, alerts]);

  const resetAll = () => {
    localStorage.removeItem(STORAGE_KEY);
    setCpu([35]);
    setMemory([55]);
    setNetwork([40]);
    setAlerts([]);
    wasOver.current = { cpu: false, memory: false, network: false };
  };

  const histories = { cpu, memory, network };

  return (
    <div style={{ maxWidth: 650, margin: '0 auto', padding: 16 }}>
      <h3>System Monitor</h3>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 12 }}>
        <strong>
          {isRunning ? '🟢 Monitoring' : isTabHidden ? '⏸ Paused (tab hidden)' : '⏸ Paused'}
        </strong>
        <button onClick={() => setIsPaused(prev => !prev)}>{isPaused ? 'Resume' : 'Pause'}</button>
        <button onClick={resetAll}>Reset data</button>
      </div>

      {/* Requirement 1: one card per metric */}
      {Object.keys(METRICS).map(key => {
        const { label, unit, max, threshold } = METRICS[key];
        const history = histories[key];
        const value = history.at(-1);
        const color = getColor(value, threshold);

        return (
          <div key={key} style={{ border: '1px solid #ccc', borderRadius: 8, padding: 10, marginBottom: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <strong>{label}</strong>
              <span style={{ color, fontWeight: 'bold' }}>{value}{unit}</span>
            </div>

            {/* Progress bar */}
            <div style={{ background: 'rgba(128,128,128,0.25)', borderRadius: 4, height: 10, margin: '6px 0' }}>
              <div style={{ width: `${(value / max) * 100}%`, background: color, height: '100%', borderRadius: 4, transition: 'width 0.3s' }} />
            </div>

            {/* Mini history chart: one thin bar per reading */}
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 40 }}>
              {history.map((reading, index) => (
                <div
                  key={index}
                  title={`${reading}${unit}`}
                  style={{ flex: 1, height: `${(reading / max) * 100}%`, background: getColor(reading, threshold), opacity: 0.7 }}
                />
              ))}
            </div>
          </div>
        );
      })}

      {/* Requirement 4: alert list */}
      <h4>Alerts</h4>
      {alerts.length === 0 ? (
        <p>✅ No alerts. Everything is within limits.</p>
      ) : (
        <ul style={{ paddingLeft: 18 }}>
          {alerts.map(alert => (
            <li key={alert.id} style={{ color: '#e03131' }}>
              ⚠️ {alert.message} <small>({alert.time})</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SystemMonitor;