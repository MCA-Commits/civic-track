import Issue from "../models/Issue.js";

export async function createIssue(req, res) {
  try {
    const { title, category, description, location, imageUrl } = req.body;
    if (!title || !category || !description || !location) {
      return res.status(400).json({ message: "Title, category, description and location are required" });
    }
    const issue = await Issue.create({
      title, category, description, location, imageUrl: imageUrl || "", reportedBy: req.user._id
    });
    res.status(201).json({ message: "Issue reported successfully", issue });
  } catch (error) { res.status(500).json({ message: error.message }); }
}

export async function myIssues(req, res) {
  try {
    const issues = await Issue.find({ reportedBy: req.user._id }).sort({ createdAt: -1 });
    res.json({ issues });
  } catch (error) { res.status(500).json({ message: error.message }); }
}

export async function exploreIssues(req, res) {
  try {
    const filter = { status: { $ne: "Pending" } };
    if (req.query.category) filter.category = req.query.category;
    if (req.query.status) filter.status = req.query.status;
    if (req.query.q) filter.$or = [
      { title: { $regex: req.query.q, $options: "i" } },
      { location: { $regex: req.query.q, $options: "i" } },
      { complaintId: { $regex: req.query.q, $options: "i" } }
    ];
    const issues = await Issue.find(filter).populate("reportedBy", "name").sort({ createdAt: -1 });
    res.json({ issues });
  } catch (error) { res.status(500).json({ message: error.message }); }
}

export async function dashboardStats(req, res) {
  try {
    const [total, pending, progress, resolved, mine] = await Promise.all([
      Issue.countDocuments(), Issue.countDocuments({ status: "Pending" }),
      Issue.countDocuments({ status: "In Progress" }), Issue.countDocuments({ status: "Resolved" }),
      Issue.countDocuments({ reportedBy: req.user._id })
    ]);
    res.json({ total, pending, inProgress: progress, resolved, mine });
  } catch (error) { res.status(500).json({ message: error.message }); }
}
