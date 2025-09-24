import mongoose from 'mongoose';

const NoteSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Note', NoteSchema);


