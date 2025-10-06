import mongoose from 'mongoose';

// Clear any existing model to avoid schema conflicts
if (mongoose.models.Project) {
  delete mongoose.models.Project;
}

const versionHistorySchema = new mongoose.Schema({
  date: { type: String, required: false },
  name: { type: String, required: false },
  update: { type: String, required: false },
}, { _id: false });

const stakeholderSchema = new mongoose.Schema({
  role: { type: String, required: false },
  name: { type: String, required: false },
}, { _id: false });

const quickLinkSchema = new mongoose.Schema({
  title: { type: String, required: false },
  url: { type: String, required: false },
}, { _id: false });

const projectSchema = new mongoose.Schema(
  {
    projectId: { type: String, required: false, unique: true, sparse: true },
    title: { type: String, required: false, default: 'Untitled Project' },
    author: { type: String, required: false, default: 'Unknown' },
    versionHistory: { type: [versionHistorySchema], default: [] },
    stakeholders: { type: [stakeholderSchema], default: [] },
    quickLinks: { type: [quickLinkSchema], default: [] },
    description: {
      content: { type: String, default: '' }
    },
  },
  { 
    timestamps: true,
    strict: false // Allow additional fields
  }
);

// Ensure index is created
projectSchema.index({ projectId: 1 }, { unique: true, sparse: true });

export default mongoose.model('Project', projectSchema);