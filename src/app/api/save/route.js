import dbConnect from '@/lib/dbConnect';
import Project from '@/model/PRD';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    console.log('=== SAVE API START ===');
    
    await dbConnect();
    console.log('✅ Database connected');

    const body = await request.json();
    console.log('📥 Raw request body:', JSON.stringify(body, null, 2));
    
    const projectId = body._id || body.projectId;
    
    // Find existing document by _id or projectId field
    let existingDoc = await Project.findById(projectId) || await Project.findOne({ projectId });
    
    if (existingDoc) {
      console.log('📝 Updating existing document:', existingDoc._id);
      const result = await Project.findByIdAndUpdate(
        existingDoc._id,
        { 
          $set: {
            'description.content': body.description?.content || '',
            versionHistory: body.versionHistory || existingDoc.versionHistory || [],
            stakeholders: body.stakeholders || existingDoc.stakeholders || [],
            quickLinks: body.quickLinks || existingDoc.quickLinks || []
          }
        },
        { new: true }
      );
      
      console.log('✅ Document updated successfully');
      return NextResponse.json({ 
        success: true, 
        id: result._id,
        message: 'Data saved successfully' 
      });
    }
    
    // Create new document only if none exists
    const saveData = {
      projectId: projectId,
      title: body.title || `PRD-${projectId}`,
      author: body.author || 'System User',
      versionHistory: body.versionHistory || [],
      stakeholders: body.stakeholders || [],
      quickLinks: body.quickLinks || [],
      description: {
        content: body.description?.content || ''
      }
    };
    
    console.log('🆕 Creating new document for project:', projectId);
    const result = await Project.create(saveData);
    console.log('✅ New document created with ID:', result._id);

    // Verify save
    const saved = await Project.findById(result._id);
    console.log('🔍 Verification - Document found:', !!saved);
    
    if (saved) {
      console.log('📊 Saved data verification:', {
        id: saved._id,
        versionHistoryCount: saved.versionHistory?.length || 0,
        stakeholdersCount: saved.stakeholders?.length || 0,
        quickLinksCount: saved.quickLinks?.length || 0
      });
    }

    return NextResponse.json({ 
      success: true, 
      id: result._id,
      message: 'Data saved successfully' 
    });

  } catch (error) {
    console.error('❌ Save failed:', error.message);
    console.error('Stack:', error.stack);
    
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}