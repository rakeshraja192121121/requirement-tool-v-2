import mongoose from 'mongoose';

const runbookSchema = new mongoose.Schema(
  {
    day: {
      type: String,
      trim: true,
      default: '',
    },
    date: {
      type: String,
      trim: true,
      default: '',
    },
    time: {
      type: String,
      trim: true,
      default: '',
    },
    component: {
      type: String,
      trim: true,
      default: '',
    },
    owner: {
      type: String,
      trim: true,
      default: '',
    },
    version: {
      type: String,
      trim: true,
      default: '',
    },
    rollback: {
      type: String,
      enum: ['', 'Rollback'],
      default: '',
    },
    rollbackComments: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

// Clear the model cache to ensure schema changes take effect
delete mongoose.models.Runbook;

export default mongoose.model('Runbook', runbookSchema);
