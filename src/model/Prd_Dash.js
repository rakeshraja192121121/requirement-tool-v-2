import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['new', 'inprogress', 'done'],
      default: 'new',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    author: {
      type: String, // username of logged-in user
      required: true,
      trim: true,
    },
  },
  { timestamps: true } // auto adds createdAt & updatedAt
);

// ✅ Prevent model overwrite in dev
export default mongoose.models.Project ||
  mongoose.model('Project', ProjectSchema);
