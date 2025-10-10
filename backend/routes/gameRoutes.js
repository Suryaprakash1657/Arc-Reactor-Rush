import express from "express";
import { submitScore, getPlayerLeaderboard, getTeamLeaderboard } from "../controllers/gameController.js";

const router = express.Router();
router.post("/submit-score", submitScore);
router.get("/leaderboard/players", getPlayerLeaderboard);
router.get("/leaderboard/teams", getTeamLeaderboard);

export default router;
