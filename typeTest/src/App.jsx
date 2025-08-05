import React, { useState, useEffect } from 'react';
import './App.css';

const sampleText = "The quick brown fox jumps over the lazy dog.";

function App() {
  const [text] = useState(sampleText);
  const [userInput, setUserInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [theme,setTheme]= useState('light');

  useEffect(() => {
    let timer;
    if (started && timeLeft > 0 && !submitted) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [started, timeLeft, submitted]);

  useEffect(()=>{
    const savedTheme = localStorage.getItem('theme');
    if(savedTheme){
      setTheme(savedTheme);
      document.body.className = savedTheme;
    }
  },[]);

  const handleChange = (e) => {
    if (!started) setStarted(true);
    setUserInput(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Backspace") {
      e.preventDefault(); 
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
    calculateResults();
  };

  const calculateResults = () => {
    const wordsTyped = userInput.trim().split(" ").length;
    setWpm(wordsTyped);

    let correct = 0;
    for (let i = 0; i < userInput.length; i++) {
      if (userInput[i] === text[i]) correct++;
    }

    const acc = (correct / text.length) * 100;
    setAccuracy(Math.round(acc));
  };

  const resetTest = () => {
    setUserInput('');
    setTimeLeft(60);
    setStarted(false);
    setSubmitted(false);
    setWpm(0);
    setAccuracy(100);
  };

  const renderLiveText = () => {
    return text.split('').map((char, idx) => {
      const typedChar = userInput[idx];

      let color = 'black';
      if (typedChar === undefined) color = 'gray'; // not typed yet
      else if (typedChar === char) color = 'blue'; // matched
      else color = 'red'; // mismatched

      return (
        <span
          key={idx}
          style={{
            color: color,
            fontWeight: 'bold',
          }}
        >
          {char}
        </span>
      );
    });
  };


  const toggleTheme = () =>{
    const newTheme =theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.body.className = newTheme;
    localStorage.setItem("theme",newTheme);
  };


return (
    <div className="container">
      <div className="card">
        <h1 className="title">🔥 Typing Test 🔥</h1>
        <p className="timer"><strong>Time Left:</strong> {timeLeft}s</p>

        <div className="text-box">
          {renderLiveText()}
        </div>

        <textarea
          value={userInput}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={submitted}
          rows={5}
          cols={50}
          placeholder="Start typing here..."
          className="input-box"
        />
        <br />

        {!submitted && (
          <button className="submit-btn" onClick={handleSubmit}>
            Submit
          </button>
        )}

        {submitted && (
          <>
            <p><strong>WPM:</strong> {wpm}</p>
            <p><strong>Accuracy:</strong> {accuracy}%</p>
            <button className="restart-btn" onClick={resetTest}>Restart</button>
          </>
        )}
      </div>
    </div>
  );
}


export default App;
