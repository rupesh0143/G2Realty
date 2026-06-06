const Deal = require('../../../models/Deal');
import { NextResponse } from 'next/server';
import { verifyAuth } from '../../../lib/auth-middleware';

export async function GET() {
  try {
    const deals = await Deal.findAll();
    
    return NextResponse.json({
      success: true,
      data: deals
    });
  } catch (error) {
    console.error('Database Error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch deals'
    }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    // Verify authentication
    const auth = verifyAuth(request);
    if (!auth.authenticated) {
      return NextResponse.json(
        {
          success: false,
          error: "Authentication required",
        },
        { status: 401 },
      );
    }

    const data = await request.json();

    const deal = await Deal.create({
      propertyImg: data.propertyImg,
      propertyStatus: data.propertyStatus,
      propertyType: data.propertyType || "Unit", // Default to 'Unit' if not provided
      propertyName: data.propertyName,
      propertyListingDate: data.propertyListingDate,
      propertyAmount: data.propertyAmount,
      propertyAddress: data.propertyAddress,
      reflinkListing: data.reflinkListing || null,
    });

    return NextResponse.json({
      success: true,
      data: deal,
      message: "Deal created successfully",
    });
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to create deal",
      },
      { status: 500 },
    );
  }
}

export async function PUT(request) {
  try {
    // Verify authentication
    const auth = verifyAuth(request);
    if (!auth.authenticated) {
      return NextResponse.json(
        {
          success: false,
          error: "Authentication required",
        },
        { status: 401 },
      );
    }

    const data = await request.json();
    const { id, ...updateData } = data;

    // Get current deal to check for old image
    const currentDeal = await Deal.findById(id);
    const oldImagePath = currentDeal?.propertyImg;

    // Delete old image if new one is uploaded and different
    if (
      oldImagePath &&
      updateData.propertyImg &&
      oldImagePath !== updateData.propertyImg &&
      oldImagePath.includes("deal_")
    ) {
      try {
        const fs = require("fs");
        const path = require("path");
        const oldFilePath = path.join(process.cwd(), "public", oldImagePath);
        if (fs.existsSync(oldFilePath)) {
          fs.unlinkSync(oldFilePath);
        }
      } catch (error) {
        console.warn("Failed to delete old image:", error);
      }
    }

    const deal = await Deal.update(id, {
      propertyImg: updateData.propertyImg || oldImagePath, // Keep old if no new image
      propertyStatus: updateData.propertyStatus,
      propertyType: updateData.propertyType || "Unit",
      propertyName: updateData.propertyName,
      propertyListingDate: updateData.propertyListingDate,
      propertyAmount: updateData.propertyAmount,
      propertyAddress: updateData.propertyAddress,
      reflinkListing: updateData.reflinkListing || null,
    });

    if (!deal) {
      return NextResponse.json(
        {
          success: false,
          error: "Deal not found",
        },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      data: deal,
      message: "Deal updated successfully",
    });
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to update deal",
      },
      { status: 500 },
    );
  }
}

export async function DELETE(request) {
  try {
    // Verify authentication
    const auth = verifyAuth(request);
    if (!auth.authenticated) {
      return NextResponse.json({
        success: false,
        error: 'Authentication required'
      }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    const deal = await Deal.delete(id);
    
    if (!deal) {
      return NextResponse.json({
        success: false,
        error: 'Deal not found'
      }, { status: 404 });
    }
    
    return NextResponse.json({
      success: true,
      message: 'Deal deleted successfully'
    });
  } catch (error) {
    console.error('Database Error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to delete deal'
    }, { status: 500 });
  }
} 