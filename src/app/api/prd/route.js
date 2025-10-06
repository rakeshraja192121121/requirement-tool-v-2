import dbConnect from '@/lib/dbConnect';
import Project from '@/model/Prd_Dash';
import { NextResponse } from 'next/server';

// GET all projects (or filter by username)
export async function GET(req) {
  await dbConnect();
  const { searchParams } = new URL(req.url);
  const username = searchParams.get('username');

  const projects = await Project.find(username ? { author: username } : {});
  const mappedProjects = projects.map(project => ({
    ...project.toObject(),
    id: project._id.toString()
  }));
  return NextResponse.json(mappedProjects);
}

// POST - create a new project
export async function POST(req) {
  await dbConnect();
  const body = await req.json();
  const { title, status, username } = body;

  const newProject = await Project.create({
    title,
    status: status || 'new',
    author: username,
  });

  const mappedProject = {
    ...newProject.toObject(),
    id: newProject._id.toString()
  };

  return NextResponse.json({ card: mappedProject });
}
