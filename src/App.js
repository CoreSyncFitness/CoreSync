import React, { useState, useEffect } from "react";
function App() {
  // Mood Tracker
  const [mood, setMood] = useState("");
  const [moodHistory, setMoodHistory] = useState(() => {
    const saved = localStorage.getItem("moodHistory");
    return saved ? JSON.parse(saved) : {};
  });

  // Workout Suggestion
  const [goal, setGoal] = useState("");
  const [energy, setEnergy] = useState("");
  const [suggestion, setSuggestion] = useState("");

  // Buddy System
  const [buddies, setBuddies] = useState([]);
  const [newBuddy, setNewBuddy] = useState("");

  // Leaderboard
  const [leaderboard, setLeaderboard] = useState([]);

  // Custom Feature 1: Daily Motivation
  const [motivation, setMotivation] = useState("");
  const quotes = [
    "Push yourself, because no one else is going to do it for you!",
    "Small progress is still progress!",
    "You don’t have to be extreme, just consistent.",
    "Fall in love with taking care of yourself."
  ];

  // Custom Feature 2: Streak Tracker
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    setMotivation(quotes[Math.floor(Math.random() * quotes.length)]);

    const today = new Date().toISOString().split("T")[0];
    if (moodHistory[today]) {
      setMood(moodHistory[today]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("moodHistory", JSON.stringify(moodHistory));
  }, [moodHistory]);

  const handleMoodSubmit = () => {
    const today = new Date().toISOString().split("T")[0];
    const updatedHistory = { ...moodHistory, [today]: mood };
    setMoodHistory(updatedHistory);
    setStreak(Object.keys(updatedHistory).length);
  };

  const handleWorkoutSubmit = (e) => {
    e.preventDefault();
    const workouts = {
      "build muscle": {
        low: "Light weight training and stretching.",
        medium: "Standard weight training with moderate sets.",
        high: "Intense weightlifting with heavy sets."
      },
      "lose weight": {
        low: "Gentle yoga and walking.",
        medium: "Cardio interval training and bodyweight exercises.",
        high: "High-intensity interval training (HIIT)."
      },
      stamina: {
        low: "Easy jogging and breathing exercises.",
        medium: "Steady-state cardio for 30 minutes.",
        high: "Sprint intervals and endurance circuits."
      }
    };

    const plan = workouts[goal]?.[energy];
    setSuggestion(plan || "No workout available for that combo.");
  };

  const handleAddBuddy = () => {
    if (newBuddy) {
      const updated = [...buddies, newBuddy];
      setBuddies(updated);
      setNewBuddy("");
      const mockScore = Math.floor(Math.random() * 100);
      const updatedLeaderboard = [...leaderboard, { name: newBuddy, score: mockScore }];
      updatedLeaderboard.sort((a, b) => b.score - a.score);
      setLeaderboard(updatedLeaderboard);
    }
  };

  return (
    <div className="App">
      <h1>🌟 CoreSync</h1>
      <p className="tagline">Unlock your fitness with mood, AI & buddies</p>

      <div className="section">
        <h2>🎯 Daily Motivation</h2>
        <p>{motivation}</p>
      </div>

      <div className="section">
        <h2>🧠 Mood Check-In</h2>
        <input
          className="input"
          type="text"
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          placeholder="How are you feeling today?"
        />
        <button className="btn" onClick={handleMoodSubmit}>Save Mood</button>
      </div>

      <div className="section">
        <h2>🏋️ AI Workout Suggestion</h2>
        <form onSubmit={handleWorkoutSubmit} className="form">
          <select className="select" value={goal} onChange={(e) => setGoal(e.target.value)}>
            <option value="">Choose Goal</option>
            <option value="build muscle">Build Muscle</option>
            <option value="lose weight">Lose Weight</option>
            <option value="stamina">Increase Stamina</option>
          </select>
          <select className="select" value={energy} onChange={(e) => setEnergy(e.target.value)}>
            <option value="">Energy Level</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button className="btn">Get Workout</button>
        </form>
        {suggestion && <div className="suggestion">🔥 {suggestion}</div>}
      </div>

      <div className="section">
        <h2>🤝 Buddy System</h2>
        <input
          className="input"
          type="text"
          value={newBuddy}
          onChange={(e) => setNewBuddy(e.target.value)}
          placeholder="Add a buddy by name"
        />
        <button className="btn" onClick={handleAddBuddy}>Add Buddy</button>
        <ul className="buddy-list">
          {buddies.map((b, i) => (
            <li key={i}>👥 {b} — <i>"Keep going!"</i></li>
          ))}
        </ul>
      </div>

      <div className="section">
        <h2>🏆 Leaderboard</h2>
        <ul className="mood-list">
          {leaderboard.map((b, i) => (
            <li key={i}>#{i + 1} {b.name} - {b.score} pts</li>
          ))}
        </ul>
      </div>

      <div className="section">
        <h2>🔥 Streak Tracker</h2>
        <p>You’ve checked in for <strong>{streak}</strong> day(s)!</p>
      </div>

      <footer>🚀 Powered by CoreSync | Built with ❤️</footer>
    </div>
  );
}

export default App;
