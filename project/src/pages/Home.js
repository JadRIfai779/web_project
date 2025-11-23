import { Link } from "react-router-dom";
import Carousel from "../components/Carousel";
import photo from '../assets/p1.jpg'
import Navbar from "../components/Navbar";
 function Home({ logs, setLogs }) {
  const handleDelete = (id) => {
    setLogs((prev) => prev.filter((log) => log.id !== id));
  };

  return (
    <div className="page">
      <h1>Welcome💪</h1>
      <section className="maincard">
        <div className="line">
        <h1>Track Your Health, Every Day.</h1> <p className="troph"></p>
        </div>
        <p>Log your daily steps, meals, mood to ensure that you're on the right track.</p>
        <Link to="/track">
          <button className="primary-btn">Start Tracking🔥</button>
        </Link>
      </section>

    <Carousel></Carousel>

      <section className="section">
        <h2>Recent Progress🏁</h2>
        {logs.length === 0 && <p>No logs yet! Start tracking🏅 
          </p>}
        <div className="card-grid">
          {logs.map((log) => (
            <div key={log.id} className="card">
              <h3>📅{log.date}</h3>
              <p><strong>Steps:</strong> {log.steps}</p>
              <p><strong>Mood:</strong> {log.mood}</p>
              <p><strong>Meals:</strong> {log.meals}</p>
              <p><strong>Calories:</strong> {log.calories} kcal</p>
              <p><strong>Distance:</strong> {log.distance} km</p>

              {/* DELETE BUTTON */}
              <button
                className="delete-btn"
                onClick={() => handleDelete(log.id)}
                
              >
                <div className="delete">
                  Delete
                  </div>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
export default Home
