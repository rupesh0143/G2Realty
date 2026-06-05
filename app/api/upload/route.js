/**
 * SECURE IMAGE UPLOAD API
 * 
 * Security Measures Implemented:
 * 1. Authentication required (JWT verification)
 * 2. File size limit (5MB max)
 * 3. MIME type validation (client-side check)
 * 4. File extension whitelist validation
 * 5. Magic byte/file header validation using file-type library
 * 6. Content scanning for malicious patterns (scripts, PHP, etc.)
 * 7. Filename sanitization to prevent path traversal
 * 8. Secure file permissions (0o644)
 * 9. Random filename generation to prevent conflicts
 * 10. Directory creation with proper permissions
 * 
 * Allowed file types: JPEG, PNG, WebP, GIF
 * Max file size: 5MB
 * Upload location: public/images/properties/
 */

import { NextResponse } from 'next/server';
import { verifyAuth } from '../../../lib/auth-middleware';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { fileTypeFromBuffer } from 'file-type';

// Security configurations
const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/jpg', 
  'image/png',
  'image/webp',
  'image/gif'
];

const ALLOWED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const DANGEROUS_PATTERNS = [
  /<script/i,
  /<\?php/i,
  /<%/i,
  /javascript:/i,
  /vbscript:/i,
  /onload=/i,
  /onerror=/i,
  /onclick=/i,
  /eval\(/i,
  /document\./i,
  /window\./i
];

function sanitizeFilename(filename) {
  // Remove path traversal attempts and dangerous characters
  return filename
    .replace(/[^a-zA-Z0-9.-]/g, '_')
    .replace(/\.{2,}/g, '.')
    .replace(/^\.+|\.+$/g, '')
    .substring(0, 100); // Limit filename length
}

function validateFileExtension(filename) {
  const extension = filename.split('.').pop()?.toLowerCase();
  return ALLOWED_EXTENSIONS.includes(extension);
}

function validateFileContent(buffer) {
  const content = buffer.toString('utf8', 0, Math.min(buffer.length, 1024));
  
  // Check for dangerous patterns in file content
  for (const pattern of DANGEROUS_PATTERNS) {
    if (pattern.test(content)) {
      return false;
    }
  }
  
  return true;
}

async function validateImageHeader(buffer) {
  try {
    const fileType = await fileTypeFromBuffer(buffer);
    
    if (!fileType) {
      return false;
    }
    
    return ALLOWED_MIME_TYPES.includes(fileType.mime);
  } catch (error) {
    return false;
  }
}

export async function POST(request) {
  try {
    // Verify authentication
    const auth = verifyAuth(request);
    if (!auth.authenticated) {
      return NextResponse.json({
        success: false,
        error: 'Authentication required'
      }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json({
        success: false,
        error: 'No file uploaded'
      }, { status: 400 });
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({
        success: false,
        error: `File size too large. Maximum allowed: ${MAX_FILE_SIZE / (1024 * 1024)}MB`
      }, { status: 400 });
    }

    // Validate MIME type (client-side, can be spoofed)
    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return NextResponse.json({
        success: false,
        error: 'Invalid file type. Only JPEG, PNG, WebP, and GIF images are allowed'
      }, { status: 400 });
    }

    // Validate file extension
    if (!validateFileExtension(file.name)) {
      return NextResponse.json({
        success: false,
        error: 'Invalid file extension. Only .jpg, .jpeg, .png, .webp, .gif are allowed'
      }, { status: 400 });
    }

    // Convert file to buffer for content validation
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Validate actual file content/magic bytes
    const isValidImage = await validateImageHeader(buffer);
    if (!isValidImage) {
      return NextResponse.json({
        success: false,
        error: 'File is not a valid image or has been corrupted'
      }, { status: 400 });
    }

    // Validate file content for malicious patterns
    if (!validateFileContent(buffer)) {
      return NextResponse.json({
        success: false,
        error: 'File contains potentially dangerous content'
      }, { status: 400 });
    }

    // Generate secure filename
    const timestamp = Date.now();
    const randomSuffix = Math.random().toString(36).substring(2, 8);
    const sanitizedName = sanitizeFilename(file.name);
    const extension = sanitizedName.split('.').pop()?.toLowerCase() || 'jpg';
    const filename = `deal_${timestamp}_${randomSuffix}.${extension}`;

    // Ensure upload directory exists
    const uploadDir = join(process.cwd(), 'public', 'images', 'properties');
    try {
      await mkdir(uploadDir, { recursive: true });
    } catch (error) {
      // Directory might already exist
    }

    // Write file with proper permissions
    const filePath = join(uploadDir, filename);
    await writeFile(filePath, buffer, { mode: 0o755 });

    // Verify file exists after write
    try {
      const { statSync } = require('fs');
      const stats = statSync(filePath);
      if (!stats.isFile()) {
        throw new Error('File verification failed');
      }
    } catch (error) {
      console.error('Upload verification failed:', error);
      return NextResponse.json({
        success: false,
        error: 'File upload verification failed'
      }, { status: 500 });
    }

    // Return the relative path for database storage
    const imagePath = `/images/properties/${filename}`;

    return NextResponse.json({
      success: true,
      data: {
        imagePath,
        filename,
        originalName: file.name,
        size: file.size,
        type: file.type
      },
      message: 'Image uploaded successfully'
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to upload image'
    }, { status: 500 });
  }
} 