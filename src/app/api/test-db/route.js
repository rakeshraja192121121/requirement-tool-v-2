import dbConnect from '@/lib/dbConnect';
import Project from '@/model/PRD';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    console.log('Testing database connection...');
    await dbConnect();
    console.log('Database connected successfully');

    // Try to create a simple test document
    const testData = {
      versionHistory: [{ date: '2024-01-01', name: 'Test', update: 'Test update' }],
      stakeholders: [],
      quickLinks: [],
      description: { content: 'Test description' }
    };

    const created = await Project.create(testData);
    console.log('Test document created:', created._id);

    return NextResponse.json({ 
      success: true, 
      message: 'Database connection and save working',
      testId: created._id 
    });
  } catch (error) {
    console.error('Database test failed:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}