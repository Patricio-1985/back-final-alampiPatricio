import Pet from '../models/pet.model.js';

const getAll  = () => Pet.find();
const getById = (id) => Pet.findById(id);
const create  = (data) => Pet.create(data);
const update  = (id, data) => Pet.findByIdAndUpdate(id, data, { returnDocument: 'after' });
const remove  = (id) => Pet.findByIdAndDelete(id);

export default { getAll, getById, create, update, remove };

