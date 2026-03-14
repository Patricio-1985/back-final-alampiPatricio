import mongoose from 'mongoose';

const petSchema = new mongoose.Schema(
  {
    name:      { type: String, required: true },
    specie:    { type: String, required: true },
    birthDate: { type: String },
    adopted:   { type: Boolean, default: false },
    owner:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: true }
);

const Pet = mongoose.model('Pet', petSchema);
export default Pet;
