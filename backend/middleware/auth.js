import jwt from "jsonwebtoken";

export const createToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "1d" });

export const auth = (role) => (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    if (req.user.role !== role) {
      return res.status(403).json({ message: "Not allowed" });
    }
    next();
  } catch {
    res.status(401).json({ message: "Please log in again" });
  }
};
