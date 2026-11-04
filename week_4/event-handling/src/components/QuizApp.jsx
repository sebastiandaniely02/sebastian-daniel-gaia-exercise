import { useState, useEffect, useRef } from 'react';

const QUIZ_TIME = 60; // seconds

// Each question: text, 4 options, and the INDEX of the correct option (0-3)
const questions = [
  {
    question: 'What does React wrap native browser events in?',
    options: ['NativeWrapper', 'SyntheticEvent', 'BrowserEvent', 'ReactDOMEvent'],
    correct: 1,
  },
  {
    question: 'Which method stops the browser default behaviour (e.g. a form reloading the page)?',
    options: ['e.stopPropagation()', 'e.preventDefault()', 'e.cancel()', 'e.stop()'],
    correct: 1,
  },
  {
    question: 'Which method stops an event from bubbling up to parent elements?',
    options: ['e.preventDefault()', 'e.halt()', 'e.stopPropagation()', 'e.blockParent()'],
    correct: 2,
  },
  {
    question: 'Which event fires every time the value of an input changes in React?',
    options: ['onSubmit', 'onBlur', 'onFocus', 'onChange'],
    correct: 3,
  },
  {
    question: 'In e.target vs e.currentTarget, which one is the element the listener is attached to?',
    options: ['e.currentTarget', 'e.target', 'Both are the same', 'Neither'],
    correct: 0,
  },
];

function QuizApp() {
  // STATE
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null)); // null = not answered
  const [timeLeft, setTimeLeft] = useState(QUIZ_TIME);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const quizRef = useRef(null);

  // Give the quiz focus when it appears, so number keys work straight away
  useEffect(() => {
    if (!isSubmitted) quizRef.current?.focus();
  }, [isSubmitted]);

  // TIMER with automatic submission
  useEffect(() => {
    if (isSubmitted) return;          // stop the timer once submitted
    if (timeLeft === 0) {
      setIsSubmitted(true);           // time's up -> auto-submit (no validation)
      return;
    }
    const timerId = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timerId); // cleanup: cancel the old timer
  }, [timeLeft, isSubmitted]);

  // Choose an answer (used by BOTH mouse click and keyboard)
  const selectAnswer = (optionIndex) => {
    setAnswers((prev) => {
      const updated = [...prev];           // copy - never mutate state directly
      updated[currentQuestion] = optionIndex;
      return updated;
    });
    setError('');
  };

  // KEYBOARD navigation: 1-4 pick an answer, arrows move between questions
  const handleKeyDown = (e) => {
    if (['1', '2', '3', '4'].includes(e.key)) {
      selectAnswer(Number(e.key) - 1); // key "1" -> option index 0
    } else if (e.key === 'ArrowRight' && currentQuestion < questions.length - 1) {
      setCurrentQuestion((q) => q + 1);
    } else if (e.key === 'ArrowLeft' && currentQuestion > 0) {
      setCurrentQuestion((q) => q - 1);
    }
  };

  // FORM VALIDATION before submission
  const handleSubmit = (e) => {
    e.preventDefault(); // stop the <form> from reloading the page

    const unanswered = answers
      .map((answer, index) => (answer === null ? index + 1 : null))
      .filter((n) => n !== null);

    if (unanswered.length > 0) {
      setError(`Please answer question(s): ${unanswered.join(', ')}`);
      setCurrentQuestion(unanswered[0] - 1); // jump to the first unanswered one
      return;
    }
    setIsSubmitted(true);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setAnswers(Array(questions.length).fill(null));
    setTimeLeft(QUIZ_TIME);
    setIsSubmitted(false);
    setError('');
  };

  // ---------- RESULTS SCREEN ----------
  if (isSubmitted) {
    const score = answers.filter((answer, i) => answer === questions[i].correct).length;

    return (
      <div style={{ maxWidth: 600, margin: '0 auto', padding: 16 }}>
        <h3>Results</h3>
        <p style={{ fontSize: 20 }}>
          You scored <strong>{score} / {questions.length}</strong>
        </p>

        {questions.map((q, i) => {
          const isCorrect = answers[i] === q.correct;
          return (
            <div key={i} style={{ border: '1px solid #ccc', borderRadius: 4, padding: 10, margin: '8px 0', textAlign: 'left' }}>
              <p>{isCorrect ? '✅' : '❌'} <strong>Q{i + 1}.</strong> {q.question}</p>
              <p>Your answer: {answers[i] === null ? 'Not answered' : q.options[answers[i]]}</p>
              {!isCorrect && <p>Correct answer: {q.options[q.correct]}</p>}
            </div>
          );
        })}

        <button onClick={restartQuiz}>Try again</button>
      </div>
    );
  }

  // ---------- QUIZ SCREEN ----------
  const q = questions[currentQuestion];
  const answeredCount = answers.filter((a) => a !== null).length;
  const progress = (answeredCount / questions.length) * 100;

  return (
    <form
      ref={quizRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onSubmit={handleSubmit}
      style={{ maxWidth: 600, margin: '0 auto', padding: 16, outline: 'none' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h3>Quiz</h3>
        <h3 style={{ color: timeLeft <= 10 ? 'red' : 'inherit' }}>⏱ {timeLeft}s</h3>
      </div>

      {/* PROGRESS BAR - width grows as more questions are answered */}
      <div style={{ background: '#ddd', borderRadius: 4, height: 10 }}>
        <div style={{ width: `${progress}%`, background: '#28a745', height: '100%', borderRadius: 4, transition: 'width 0.3s ease' }} />
      </div>
      <p>{answeredCount} of {questions.length} answered</p>

      <p><strong>Question {currentQuestion + 1}:</strong> {q.question}</p>

      {/* MULTIPLE CHOICE with click selection */}
      {q.options.map((option, index) => {
        const isChosen = answers[currentQuestion] === index;
        return (
          <button
            key={index}
            type="button" // IMPORTANT: without this, a button inside a form acts as "submit"
            onClick={() => selectAnswer(index)}
            style={{
              display: 'block',
              width: '100%',
              textAlign: 'left',
              padding: 10,
              margin: '6px 0',
              borderRadius: 4,
              cursor: 'pointer',
              border: isChosen ? '2px solid #007bff' : '1px solid #ccc',
              background: isChosen ? 'rgba(0, 123, 255, 0.2)' : 'transparent',
            }}
          >
            <strong>{index + 1}.</strong> {option}
          </button>
        );
      })}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
        <button type="button" disabled={currentQuestion === 0} onClick={() => setCurrentQuestion((c) => c - 1)}>
          ← Previous
        </button>

        {currentQuestion < questions.length - 1 ? (
          <button type="button" onClick={() => setCurrentQuestion((c) => c + 1)}>
            Next →
          </button>
        ) : (
          <button type="submit">Submit</button>
        )}
      </div>

      <small>Keys 1–4 choose an answer • ← → move between questions</small>
    </form>
  );
}

export default QuizApp;