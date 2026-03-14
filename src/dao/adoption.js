import Adoption from '../models/adoption.model.js';

const getAll  = () => Adoption.find().populate('owner').populate('pet');
const getById = (id) => Adoption.findById(id).populate('owner').populate('pet');
const create  = (data) => Adoption.create(data);

export default { getAll, getById, create };
