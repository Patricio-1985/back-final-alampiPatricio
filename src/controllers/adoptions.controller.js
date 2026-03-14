import adoptionDao from '../dao/adoption.js';
import userDao from '../dao/user.js';
import petDao from '../dao/pet.js';

const getAll = async (req, res) => {
  try {
    const adoptions = await adoptionDao.getAll();
    res.status(200).json({ status: 'success', payload: adoptions });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const adoption = await adoptionDao.getById(req.params.aid);
    if (!adoption) return res.status(404).json({ status: 'error', message: 'Adoption not found' });
    res.status(200).json({ status: 'success', payload: adoption });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

const create = async (req, res) => {
  try {
    const { uid, pid } = req.params;

    const user = await userDao.getById(uid);
    if (!user) return res.status(404).json({ status: 'error', message: 'User not found' });

    const pet = await petDao.getById(pid);
    if (!pet) return res.status(404).json({ status: 'error', message: 'Pet not found' });

    if (pet.adopted) return res.status(400).json({ status: 'error', message: 'Pet already adopted' });

    const adoption = await adoptionDao.create({ owner: uid, pet: pid });

    await petDao.update(pid, { adopted: true, owner: uid });
    await userDao.update(uid, { $push: { pets: pid } });

    res.status(201).json({ status: 'success', payload: adoption });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

export default { getAll, getById, create };