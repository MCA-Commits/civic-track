import Issue from "../models/Issue.js";

export async function listAllIssues(_req, res) {
  try {
    const issues = await Issue.find().populate("reportedBy", "name email").sort({ createdAt: -1 });
    res.json({ issues });
  } catch (error) { res.status(500).json({ message: error.message }); }
}

export async function updateIssue(req, res) {
  try {
    const { status, department } = req.body;
    const allowed = ["Pending", "Verified", "In Progress", "Resolved"];
    if (status && !allowed.includes(status)) return res.status(400).json({ message: "Invalid status" });
    const update = {};
    if (status) update.status = status;
    if (department !== undefined) update.department = department;
    const issue = await Issue.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true })
      .populate("reportedBy", "name email");
    if (!issue) return res.status(404).json({ message: "Issue not found" });
    res.json({ message: "Issue updated", issue });
  } catch (error) { res.status(500).json({ message: error.message }); }
}
