export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import connectMongoDB from "../../../lib/mongoDB";
import RcaDetails from "../../../model/RcaDetails";

export async function GET(request) {
  try {
    await connectMongoDB();
    const { searchParams } = new URL(request.url);
    const cardID = searchParams.get("cardID");

    if (cardID) {
      const rcaDetails = await RcaDetails.findOne({ cardID });
      return NextResponse.json(rcaDetails || {});
    }
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectMongoDB();
    const data = await request.json();
    const rcaDetails = new RcaDetails(data);
    const savedRcaDetails = await rcaDetails.save();
    return NextResponse.json(savedRcaDetails, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request) {
  try {
    await connectMongoDB();
    const data = await request.json();
    const { cardID, ...updateData } = data;

    const updatedRcaDetails = await RcaDetails.findOneAndUpdate(
      { cardID },
      updateData,
      { new: true, upsert: true }
    );

    return NextResponse.json(updatedRcaDetails);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}