import { NextResponse } from 'next/server';
import { readFile } from 'fs/promises';
import { join } from 'path';

export async function GET(request, { params }) {
  try {
    // Await params in Next.js 15+
    const resolvedParams = await params;
    const imagePath = resolvedParams.path.join('/');
    const filePath = join(process.cwd(), 'public', 'images', imagePath);
    
    const imageBuffer = await readFile(filePath);
    
    // Get file extension for content type
    const ext = imagePath.split('.').pop()?.toLowerCase();
    const contentTypes = {
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg', 
      png: 'image/png',
      webp: 'image/webp',
      gif: 'image/gif'
    };
    
    return new NextResponse(imageBuffer, {
      headers: {
        'Content-Type': contentTypes[ext] || 'image/jpeg',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    });
  } catch (error) {
    return new NextResponse('Image not found', { status: 404 });
  }
}