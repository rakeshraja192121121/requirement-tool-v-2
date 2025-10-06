import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  projects: {}, // Store data by project ID: { 'prd-1': { versionHistory: [] }, 'prd-2': { versionHistory: [] } }
  currentProjectId: null,
  dirty: false,
  saving: false,
  loading: false,
  error: null,
};

const projectSlice = createSlice({
  name: 'project',
  initialState,
  reducers: {
    // ---------- PROJECT MANAGEMENT ----------
    setCurrentProject: (state, action) => {
      const projectId = action.payload;
      state.currentProjectId = projectId;
      if (!state.projects[projectId]) {
        state.projects[projectId] = {
          versionHistory: [],
          stakeholders: [],
          quickLinks: [],
          description: { _id: null, content: '' },
        };
      }
    },

    loadProjectData: (state, action) => {
      const { projectId, data } = action.payload;
      state.currentProjectId = projectId;
      state.projects[projectId] = {
        versionHistory: data.versionHistory || [],
        stakeholders: data.stakeholders || [],
        quickLinks: data.quickLinks || [],
        description: data.description || { content: '' },
      };
      state.dirty = false;
      state.loading = false;
    },

    syncProjectData: (state, action) => {
      const { projectId, data } = action.payload;
      if (!state.projects[projectId]) {
        state.projects[projectId] = {
          versionHistory: [],
          stakeholders: [],
          quickLinks: [],
          description: { content: '' },
        };
      }
      // Only update the data, don't change dirty state
      if (data.versionHistory) state.projects[projectId].versionHistory = data.versionHistory;
      if (data.stakeholders) state.projects[projectId].stakeholders = data.stakeholders;
      if (data.quickLinks) state.projects[projectId].quickLinks = data.quickLinks;
      if (data.description) state.projects[projectId].description = data.description;
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    // ---------- VERSION HISTORY ----------
    addVersionHistory: (state, action) => {
      const projectId = state.currentProjectId;
      if (projectId && state.projects[projectId]) {
        state.projects[projectId].versionHistory.push(action.payload);
        state.dirty = true;
      }
    },
    updateVersionHistory: (state, action) => {
      const projectId = state.currentProjectId;
      if (projectId && state.projects[projectId]) {
        const { _id, data } = action.payload;
        const index = state.projects[projectId].versionHistory.findIndex((v) => v._id === _id);
        if (index !== -1) {
          state.projects[projectId].versionHistory[index] = {
            ...state.projects[projectId].versionHistory[index],
            ...data,
          };
        }
        state.dirty = true;
      }
    },
    deleteVersionHistory: (state, action) => {
      const projectId = state.currentProjectId;
      if (projectId && state.projects[projectId]) {
        state.projects[projectId].versionHistory = state.projects[projectId].versionHistory.filter(
          (v) => v._id !== action.payload
        );
        state.dirty = true;
      }
    },

    // ---------- STAKEHOLDERS ----------
    addStakeholder: (state, action) => {
      const projectId = state.currentProjectId;
      if (projectId && state.projects[projectId]) {
        state.projects[projectId].stakeholders.push(action.payload);
        state.dirty = true;
      }
    },
    updateStakeholder: (state, action) => {
      const projectId = state.currentProjectId;
      if (projectId && state.projects[projectId]) {
        const { _id, data } = action.payload;
        const index = state.projects[projectId].stakeholders.findIndex((s) => s._id === _id);
        if (index !== -1) {
          state.projects[projectId].stakeholders[index] = { ...state.projects[projectId].stakeholders[index], ...data };
        }
        state.dirty = true;
      }
    },
    deleteStakeholder: (state, action) => {
      const projectId = state.currentProjectId;
      if (projectId && state.projects[projectId]) {
        state.projects[projectId].stakeholders = state.projects[projectId].stakeholders.filter(
          (s) => s._id !== action.payload
        );
        state.dirty = true;
      }
    },

    // ---------- QUICK LINKS ----------
    addQuickLink: (state, action) => {
      const projectId = state.currentProjectId;
      if (projectId && state.projects[projectId]) {
        state.projects[projectId].quickLinks.push(action.payload);
        state.dirty = true;
      }
    },
    updateQuickLink: (state, action) => {
      const projectId = state.currentProjectId;
      if (projectId && state.projects[projectId]) {
        const { _id, data } = action.payload;
        const index = state.projects[projectId].quickLinks.findIndex((q) => q._id === _id);
        if (index !== -1) {
          state.projects[projectId].quickLinks[index] = { ...state.projects[projectId].quickLinks[index], ...data };
        }
        state.dirty = true;
      }
    },
    deleteQuickLink: (state, action) => {
      const projectId = state.currentProjectId;
      if (projectId && state.projects[projectId]) {
        state.projects[projectId].quickLinks = state.projects[projectId].quickLinks.filter(
          (q) => q._id !== action.payload
        );
        state.dirty = true;
      }
    },

    // ---------- DESCRIPTION ----------
    setDescription: (state, action) => {
      const projectId = state.currentProjectId;
      if (projectId && state.projects[projectId]) {
        state.projects[projectId].description = { ...state.projects[projectId].description, ...action.payload };
        state.dirty = true;
      }
    },

    // ---------- SAVE TO DB ----------
    setSaving: (state, action) => {
      state.saving = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    markClean: (state) => {
      state.dirty = false;
    },
  },
});

export const {
  setCurrentProject,
  loadProjectData,
  syncProjectData,
  setLoading,
  addVersionHistory,
  updateVersionHistory,
  deleteVersionHistory,
  addStakeholder,
  updateStakeholder,
  deleteStakeholder,
  addQuickLink,
  updateQuickLink,
  deleteQuickLink,
  setDescription,
  setSaving,
  setError,
  markClean,
} = projectSlice.actions;

export default projectSlice.reducer;