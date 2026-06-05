import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export function verifyAuth(request) {
  try {
    const token = request.cookies.get('auth-token')?.value;
    
    if (!token) {
      return { authenticated: false, error: 'No token provided' };
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    return { 
      authenticated: true, 
      user: { 
        email: decoded.email, 
        role: decoded.role 
      } 
    };
  } catch (error) {
    return { authenticated: false, error: 'Invalid token' };
  }
} 