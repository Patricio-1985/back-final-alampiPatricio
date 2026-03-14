import petDao from '../dao/pet.js';

const getAll = async (req, res) => {
  try {
    const pets = await petDao.getAll();
    res.status(200).json({ status: 'success', payload: pets });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const pet = await petDao.getById(req.params.pid);
    if (!pet) return res.status(404).json({ status: 'error', message: 'Pet not found' });
    res.status(200).json({ status: 'success', payload: pet });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

const create = async (req, res) => {
  try {
    const { name, specie, birthDate } = req.body;
    if (!name || !specie)
      return res.status(400).json({ status: 'error', message: 'Name and specie are required' });

    const pet = await petDao.create({ name, specie, birthDate });
    res.status(201).json({ status: 'success', payload: pet });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

const update = async (req, res) => {
  try {
    const pet = await petDao.update(req.params.pid, req.body);
    if (!pet) return res.status(404).json({ status: 'error', message: 'Pet not found' });
    res.status(200).json({ status: 'success', payload: pet });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const pet = await petDao.remove(req.params.pid);
    if (!pet) return res.status(404).json({ status: 'error', message: 'Pet not found' });
    res.status(200).json({ status: 'success', message: 'Pet deleted' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

export default { getAll, getById, create, update, remove };
