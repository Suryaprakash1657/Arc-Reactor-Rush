import mongoose from "mongoose";

const memberSchema = new mongoose.Schema({
  Sno: Number,
  registerNumber: String,
  name: String,
  dept: String,
  email: String,
  year: String,
  gender: String,
  hostelOrDayscholar: String,
  hostelName: String,
  roomNumber: String,
  isLeader: Boolean,
  marvelCharacter: String,
  score: { type: Number, default: 0 }
});

const teamSchema = new mongoose.Schema({
  teamNumber: Number,
  teamName: String,
  members: [memberSchema],
  password: String,
  passwordSetAt: Date,
  totalScore: { type: Number, default: 0 }
});

export default mongoose.model("Team", teamSchema);
