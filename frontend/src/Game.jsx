import { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

// --- CONSTANTS ---
const BOARD_WIDTH = 360;
const BOARD_HEIGHT = 640;
const IRONMAN_WIDTH = 45;
const IRONMAN_HEIGHT = 45;
const IRONMAN_COLLISION_X = 10;
const IRONMAN_COLLISION_Y = 8;
const LASER_WIDTH = 64;
const LASER_HEIGHT = 512;
const LASER_COLLISION_X = 5;
const LASER_COLLISION_Y = 10;
const GRAVITY = -0.4;
const VELOCITY_X = -2;
const JUMP_VELOCITY = 6;

// Assets from public folder
const PATH_CRASH = "/crash_sms.mp3";
const PATH_REPULSOR = "/ironman_repulsors.mp3";
const PATH_IRONMAN = "/ironman.png";
const PATH_TOP_LASER = "/topplaser.png";
const PATH_BOTTOM_LASER = "/bottomlaser.png";
const PATH_BACKGROUND = "/newyork.png";

// Backend API URL
const API_BASE_URL = "http://localhost:5000/api";

const Game = () => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const laserIntervalRef = useRef(null);
  const navigate = useNavigate();

  // --- Game State ---
  const ironmanRef = useRef({ x: BOARD_WIDTH / 8, y: BOARD_HEIGHT / 2, width: IRONMAN_WIDTH, height: IRONMAN_HEIGHT });
  const velocityYRef = useRef(0);
  const lasersRef = useRef([]);
  const scoreRef = useRef(0);
  const [, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // --- Assets ---
  const ironmanImg = useRef(new Image());
  const topLaserImg = useRef(new Image());
  const bottomLaserImg = useRef(new Image());
  const crashSound = useRef(new Audio(PATH_CRASH));
  const repulsorSound = useRef(new Audio(PATH_REPULSOR));

  // --- Collision Detection ---
  const detectCollision = useCallback((a, b) => {
    const ax = a.x + IRONMAN_COLLISION_X;
    const ay = a.y + IRONMAN_COLLISION_Y;
    const aw = a.width - IRONMAN_COLLISION_X * 2;
    const ah = a.height - IRONMAN_COLLISION_Y * 2;

    const bx = b.x + LASER_COLLISION_X;
    const by = b.y + LASER_COLLISION_Y;
    const bw = b.width - LASER_COLLISION_X * 2;
    const bh = b.height - LASER_COLLISION_Y * 2;

    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
  }, []);

  // --- End Game ---
  const endGame = useCallback(async () => {
    if (gameOver) return;

    crashSound.current.currentTime = 0;
    crashSound.current.play().catch(() => {});

    setGameOver(true);
    if (laserIntervalRef.current) clearInterval(laserIntervalRef.current);
    if (animationRef.current) cancelAnimationFrame(animationRef.current);

    // --- Submit score to backend ---
    try {
      const teamId = localStorage.getItem("teamId");
      const memberId = localStorage.getItem("memberId");
      const score = Math.floor(scoreRef.current);

      if (teamId && memberId) {
        await fetch(`${API_BASE_URL}/game/submit-score`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ teamId, memberId, score }),
        });
      }
    } catch (err) {
      console.error("Failed to submit score:", err);
    }
  }, [gameOver]);

  // --- Place Lasers ---
  const placeLasers = useCallback(() => {
    if (gameOver) return;
    const randomY = -LASER_HEIGHT / 4 - Math.random() * (LASER_HEIGHT / 2);
    const opening = BOARD_HEIGHT / 4;

    lasersRef.current.push({
      img: topLaserImg.current,
      x: BOARD_WIDTH,
      y: randomY,
      width: LASER_WIDTH,
      height: LASER_HEIGHT,
      passed: false,
    });

    lasersRef.current.push({
      img: bottomLaserImg.current,
      x: BOARD_WIDTH,
      y: randomY + LASER_HEIGHT + opening,
      width: LASER_WIDTH,
      height: LASER_HEIGHT,
      passed: false,
    });
  }, [gameOver]);

  // --- Game Over Screen ---
  const drawGameOverScreen = (ctx) => {
    ctx.fillStyle = "white";
    ctx.font = "45px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(Math.floor(scoreRef.current), 5, 45);

    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.fillRect(0, BOARD_HEIGHT / 2 - 100, BOARD_WIDTH, 180);

    ctx.fillStyle = "red";
    ctx.font = "bold 60px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("GAME OVER", BOARD_WIDTH / 2, BOARD_HEIGHT / 2 - 20);

    ctx.fillStyle = "white";
    ctx.font = "30px sans-serif";
    ctx.fillText("FINAL SCORE: " + Math.floor(scoreRef.current), BOARD_WIDTH / 2, BOARD_HEIGHT / 2 + 30);

    ctx.fillStyle = "yellow";
    ctx.font = "20px sans-serif";
    ctx.fillText("Press Space/Up to Restart", BOARD_WIDTH / 2, BOARD_HEIGHT / 2 + 70);

    ctx.textAlign = "left";
  };

  // --- Update Loop ---
  const update = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    if (gameOver) {
      drawGameOverScreen(ctx);
      return;
    }

    ctx.clearRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT);

    // Ironman Physics
  // Ironman Physics
velocityYRef.current += GRAVITY;
ironmanRef.current.y += velocityYRef.current;

// Clamp to top
if (ironmanRef.current.y < 0) {
  ironmanRef.current.y = 0;
  velocityYRef.current = 0;
}

// Clamp to bottom
if (ironmanRef.current.y + IRONMAN_HEIGHT > BOARD_HEIGHT) {
  ironmanRef.current.y = BOARD_HEIGHT - IRONMAN_HEIGHT;
  endGame(); // hits the ground -> game over
}


    // Draw Ironman
    ctx.drawImage(ironmanImg.current, ironmanRef.current.x, ironmanRef.current.y, ironmanRef.current.width, ironmanRef.current.height);

    // Lasers
    const currentLasers = lasersRef.current;
    for (let i = 0; i < currentLasers.length; i++) {
      const laser = currentLasers[i];
      laser.x += VELOCITY_X;
      ctx.drawImage(laser.img, laser.x, laser.y, laser.width, laser.height);

      if (!laser.passed && ironmanRef.current.x > laser.x + laser.width) {
        scoreRef.current += 0.5;
        laser.passed = true;
        setScore(Math.floor(scoreRef.current));
      }

      if (detectCollision(ironmanRef.current, laser)) return endGame();
    }

    lasersRef.current = currentLasers.filter((l) => l.x > -LASER_WIDTH);

    // Draw Score
    ctx.fillStyle = "white";
    ctx.font = "45px sans-serif";
    ctx.fillText(Math.floor(scoreRef.current), 5, 45);

    animationRef.current = requestAnimationFrame(update);
  }, [gameOver, endGame, detectCollision, setScore]);

  // --- Key Press Handler ---
const handleKeyDown = useCallback(
  (e) => {
    // Prevent page from scrolling on Space/ArrowUp
    if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyX") {
      e.preventDefault(); // ❌ add this line

      if (gameOver) {
        ironmanRef.current.y = BOARD_HEIGHT / 2;
        lasersRef.current = [];
        velocityYRef.current = 0;
        scoreRef.current = 0;
        setScore(0);
        setGameOver(false);

        laserIntervalRef.current = setInterval(placeLasers, 1500);
        animationRef.current = requestAnimationFrame(update);
        return;
      }

      velocityYRef.current = JUMP_VELOCITY;
      const repulsorClone = repulsorSound.current.cloneNode();
      repulsorClone.volume = 0.2;
      repulsorClone.play().catch(() => {});
    }
  },
  [gameOver, placeLasers, update]
);


  // --- Setup ---
  useEffect(() => {
    ironmanImg.current.src = PATH_IRONMAN;
    topLaserImg.current.src = PATH_TOP_LASER;
    bottomLaserImg.current.src = PATH_BOTTOM_LASER;

    crashSound.current.volume = 0.3;
    repulsorSound.current.volume = 0.2;

    document.addEventListener("keydown", handleKeyDown);

    laserIntervalRef.current = setInterval(placeLasers, 1500);
    animationRef.current = requestAnimationFrame(update);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (laserIntervalRef.current) clearInterval(laserIntervalRef.current);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [handleKeyDown, placeLasers, update]);

  // --- JSX Render ---
  return (
    <div style={{ textAlign: "center", minHeight: "100vh", flexDirection: "column", marginBottom:"1.5rem", justifyContent: "center", alignItems: "center", background: "none" }}>
      <canvas
        ref={canvasRef}
        width={BOARD_WIDTH}
        height={BOARD_HEIGHT}
        style={{
          backgroundImage: `url(${PATH_BACKGROUND})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "block",
          margin: "0 auto",
          border: "2px solid #fff",
          borderRadius: "8px",
        }}
      ></canvas>

      <div style={{ display: "flex", gap: "1.5rem", marginBottom: "0.5rem", justifyContent: "center" }}>
        <button
          className="login-button"
          style={{
            minWidth: "170px",
            fontSize: "1.15rem",
            boxShadow: "0 4px 15px rgba(237, 29, 36, 0.4), inset 0 -2px 5px rgba(0,0,0,0.3)",
            border: "none",
            borderRadius: "4px",
            letterSpacing: "2px",
            textTransform: "uppercase",
            cursor: "pointer",
          }}
          onClick={() => navigate("/leaderboard")}
        >
          Leaderboard
        </button>
      </div>
    </div>
  );
};

export default Game;
