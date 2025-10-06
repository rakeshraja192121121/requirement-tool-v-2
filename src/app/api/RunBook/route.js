import connectMongoDB from '../../../lib/mongoDB'; // DB connection helper
import Runbook from '../../../model/RunBook'; // adjust path
import { NextResponse } from 'next/server';

// GET all runbooks (FIFO order: first entered → first shown)
export async function GET() {
  try {
    await connectMongoDB();
    const runbooks = await Runbook.find().sort({ createdAt: 1 }).lean();
    return NextResponse.json(runbooks, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST (create new runbook entry)
export async function POST(request) {
  try {
    console.log('POST request received');
    const body = await request.json();
    console.log('Request body:', body);
    
    await connectMongoDB();
    console.log('MongoDB connected');
    
    const runbookData = {
      day: body.day || '',
      date: body.date || '',
      time: body.time || '',
      component: body.component || '',
      owner: body.owner || '',
      version: body.version || '',
      rollback: body.rollback || '',
      rollbackComments: body.rollbackComments || '',
    };
    console.log('Runbook data to save:', runbookData);
    
    const newRunbook = new Runbook(runbookData);
    console.log('Runbook instance created');
    
    await newRunbook.save();
    console.log('Runbook saved successfully');
    
    return NextResponse.json(newRunbook, { status: 201 });
  } catch (error) {
    console.error('POST error details:', error);
    console.error('Error stack:', error.stack);
    return NextResponse.json({ error: error.message, stack: error.stack }, { status: 500 });
  }
}

// PATCH (update runbook entry)
export async function PATCH(request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    const body = await request.json();

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    await connectMongoDB();
    
    // Remove _id from body to avoid update conflicts
    const { _id, ...updateData } = body;
    
    const updatedRunbook = await Runbook.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: false,
    });

    if (!updatedRunbook) {
      return NextResponse.json({ error: 'Runbook not found' }, { status: 404 });
    }

    return NextResponse.json(updatedRunbook, { status: 200 });
  } catch (error) {
    console.error('PATCH error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE (remove runbook entry)
export async function DELETE(request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    await connectMongoDB();
    const deleted = await Runbook.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json({ error: 'Runbook not found' }, { status: 404 });
    }

    return NextResponse.json(
      { message: 'Runbook deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
