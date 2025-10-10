import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Game from "./Game";
import Leaderboard from "./Leaderboard";
import './App.css';

// ... (rest of the file remains the same until the return statement)

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("memberId"));

  return (
    <Router>
      <Routes>
        {/* Public Login Route - APPLY CLASS HERE */}
        <Route
          path="/login"
          element={
            !isAuthenticated ? (
              /* * WRAP Login in the div with the new class * */
              <div className="login-wallpaper-bg">
                <Login onLogin={() => setIsAuthenticated(true)} />
              </div>
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* Protected Game Route - ENSURE NO BACKGROUND CLASS IS HERE */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              /* The previous background div is removed/modified */
              <Game />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Protected Leaderboard Route - NO BACKGROUND CLASS */}
        <Route
          path="/leaderboard"
          element={isAuthenticated ? <Leaderboard /> : <Navigate to="/login" />}
        />

        {/* Catch-all redirect */}
        <Route
          path="*"
          element={<Navigate to={isAuthenticated ? "/" : "/login"} />}
        />
      </Routes>
    </Router>
  );
}

export default App;