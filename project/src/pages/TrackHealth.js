import { use, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";



function Track({ setLogs }) {
  const navigate= useNavigate();
  const [steps, setSteps] = useState("");
  const [mood, setMood] = useState("Neutral");
  const [meals, setMeals] = useState("");
  const calories =  (steps * 0.05).toFixed(0) ;
  const distance = (steps * 0.0008).toFixed(2);

  return (
    <div className="page">
      <h1>Daily Tracking👀</h1>

      <form className="form-grid" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label>Steps🔥</label>
          <input
            type="number"
            value={steps}
            onChange={(e) => setSteps(e.target.value)}
          />
        </div>

        <div>
          <label>Mood💸
          </label>
          <select
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            
          >
            <option>Happy</option>
            <option>Tired</option>
            <option>Neutral</option>
            <option>Sad</option>
            <option>Energetic</option>
          </select>
        </div>

        <div style={{ gridColumn: "1 / span 2" }}>
          <label>Meals🍕</label>
          <textarea
            rows="3"
            value={meals}
            onChange={(e) => setMeals(e.target.value)}
            placeholder="What did you eat today?"   
          />
        </div>

        {/* submit button */}
        <button
          type="submit"
          className="primary-btn"
          onClick={() => {
            const newLog = {
            id: Date.now(),
            date: new Date().toISOString().split("T")[0],
            steps: Number(steps),
            mood,
            meals,
            calories: Number(calories),
            distance: Number(distance),
            };
            setLogs((prev) => [...prev, newLog]);
            navigate('/')
          }}
        >
           Save & Go Home 
        </button>
      </form>



  {steps && (
  <div className="card" style={{ marginTop: "20px", padding: "20px" }}>
    <h2>Today's Summary</h2>
    
    {[
      { label: "Steps", value: steps },
      { label: "Mood", value: mood },
      { label: "Calories", value: calories + " kcal" },
      { label: "Distance", value: distance + " km" },
    ].map((item, index) => (
      <p key={index}>

        <strong>{item.label}:</strong> {item.value}
      </p>
    ))}

  </div>
  )}

    </div>
  );
}
export default Track;
