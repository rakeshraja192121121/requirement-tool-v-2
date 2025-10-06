import dbConnect from '@/lib/dbConnect';
import Project from '@/model/Prd_Dash';
import { NextResponse } from 'next/server';

// PATCH - update a project
export async function PATCH(req, { params }) {
  await dbConnect();
  const { id } = params;
  const body = await req.json();

  try {
    if (!id) {
      return NextResponse.json({ error: 'Project ID is required' }, { status: 400 });
    }
    
    const updatedProject = await Project.findByIdAndUpdate(
      id,
      body,
      { new: true, runValidators: true }
    );

    if (!updatedProject) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    const mappedProject = {
      ...updatedProject.toObject(),
      id: updatedProject._id.toString()
    };

    return NextResponse.json({ card: mappedProject });
  } catch (error) {
    console.error('Error updating project:', error);
    return NextResponse.json({ error: `Failed to update project: ${error.message}` }, { status: 500 });
  }
}