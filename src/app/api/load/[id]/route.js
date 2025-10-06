import dbConnect from '@/lib/dbConnect';
import Project from '@/model/PRD';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  try {
    await dbConnect();
    
    const { id } = await params;
    
    // Try to find by _id first, then by projectId
    let project = await Project.findById(id);
    
    if (!project || !project.description?.content) {
      // Try finding by projectId field
      project = await Project.findOne({ projectId: id });
      console.log('🔍 Found by projectId:', !!project);
    }
    
    console.log('🔍 Raw project from DB:', JSON.stringify(project, null, 2));
    console.log('📝 Description field:', project?.description);
    console.log('📄 Description content:', project?.description?.content);
    console.log('🗂️ All project keys:', Object.keys(project || {}));
    
    // Check if description exists in different formats
    if (project) {
      console.log('🔎 Checking description variations:');
      console.log('- project.description:', project.description);
      console.log('- project.descriptionOfWork:', project.descriptionOfWork);
      console.log('- project.workDescription:', project.workDescription);
      console.log('- project.desc:', project.desc);
    }
    
    if (!project) {
      return NextResponse.json({ 
        versionHistory: [],
        stakeholders: [],
        quickLinks: [],
        description: { content: '' }
      }, { status: 200 });
    }
    
    return NextResponse.json(project, { status: 200 });
  } catch (error) {
    console.error('Load API Error:', error);
    return NextResponse.json(
      { message: 'Error loading project', error: error.message },
      { status: 500 }
    );
  }
}