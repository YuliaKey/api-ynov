const User = require('../models/userModel');

exports.createUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    // Vérification existence
    const existingUser = await User.findByEmail(email);

    if (existingUser) {
      return res.status(409).json({
        message: 'User already exists with this email'
      });
    }

    const user = await User.create(name, email);
    res.status(201).json(user);

  } catch (error) {
    res.status(500).json(error.message);
  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    await User.update(req.params.id, name, email);
    res.json({ message: 'Utilisateur mis à jour' });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await User.delete(req.params.id);
    res.json({ message: 'Utilisateur supprimé' });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

exports.deleteAllUsers = async (req, res) => {
  try {
    await User.deleteAll();
    res.json({ message: 'Tous les utilisateurs ont été supprimés' });
  } catch (error) {
    res.status(500).json(error.message);
  }
};
