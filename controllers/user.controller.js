const { User } = require("../models");

exports.signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ message: "Email already exists." });
    }

    const user = User.build({ name, email, password, role });
    await user.save();

    return res.status(201).json({ message: "User added successfully." });
  } catch (err) {
    if (err.name === "SequelizeValidationError") {
      return res.status(400).json({
        message: "Validation error",
        errors: err.errors.map((e) => e.message),
      });
    }
    return res.status(500).json({ error: err.message });
  }
};

exports.upsertUser = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, email, password, role } = req.body;

    const existing = await User.findByPk(id);
    if (existing) {
      await existing.update(
        {
          name: name ?? existing.name,
          email: email ?? existing.email,
          password: password ?? existing.password,
          role: role ?? existing.role,
        },
        { validate: false }
      );
    } else {
      await User.create(
        { id, name, email, password: password || "default123", role: role || "user" },
        { validate: false }
      );
    }

    return res.status(200).json({ message: "User created or updated successfully" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.getUserByEmail = async (req, res) => {
  try {
    const { email } = req.query;
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "no user found" });
    }
    return res.status(200).json({ user });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ["role"] },
    });
    if (!user) {
      return res.status(404).json({ message: "no user found" });
    }
    return res.status(200).json(user);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};