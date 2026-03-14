import userDao from '../dao/user.js';

const getAll = async (req, res) => {
  try {
    const users = await userDao.getAll();
    res.status(200).json({ status: 'success', payload: users });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const user = await userDao.getById(req.params.uid);
    if (!user) return res.status(404).json({ status: 'error', message: 'User not found' });
    res.status(200).json({ status: 'success', payload: user });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

const create = async (req, res) => {
  try {
    const { first_name, last_name, email, password } = req.body;
    if (!first_name || !last_name || !email || !password)
      return res.status(400).json({ status: 'error', message: 'All fields are required' });

    const exists = await userDao.getBy({ email });
    if (exists) return res.status(400).json({ status: 'error', message: 'Email already in use' });

    const user = await userDao.create({ first_name, last_name, email, password });
    res.status(201).json({ status: 'success', payload: user });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

const update = async (req, res) => {
  try {
    const user = await userDao.update(req.params.uid, req.body);
    if (!user) return res.status(404).json({ status: 'error', message: 'User not found' });
    res.status(200).json({ status: 'success', payload: user });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const user = await userDao.remove(req.params.uid);
    if (!user) return res.status(404).json({ status: 'error', message: 'User not found' });
    res.status(200).json({ status: 'success', message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

export default { getAll, getById, create, update, remove };
