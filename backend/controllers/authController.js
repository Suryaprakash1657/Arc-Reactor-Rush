import Team from "../models/Team.js";

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const team = await Team.findOne({ "members.email": email });
    if (!team) return res.status(404).json({ message: "User not found" });

    const member = team.members.find(m => m.email === email);
    if (member.password && member.password !== password)
      return res.status(401).json({ message: "Incorrect password" });

    res.json({ 
      teamId: team._id, 
      memberId: member._id, 
      teamName: team.teamName, 
      memberName: member.name 
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
