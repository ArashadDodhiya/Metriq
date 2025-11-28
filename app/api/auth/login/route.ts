import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { loginSchema } from '@/lib/validators';
import { verifyPassword, generateToken, setAuthCookie } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    console.log('Login attempt received');
    await connectDB();
    console.log('Database connected');

    const body = await request.json();
    console.log('Request body received:', { email: body.email });
    
    const validatedData = loginSchema.parse(body);
    console.log('Data validated');

    const user = await User.findOne({ email: validatedData.email });
    console.log('User lookup:', user ? 'Found' : 'Not found');

    if (!user) {
      console.log('User not found for email:', validatedData.email);
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const isValidPassword = await verifyPassword(validatedData.password, user.password);
    console.log('Password verification:', isValidPassword ? 'Valid' : 'Invalid');

    if (!isValidPassword) {
      console.log('Invalid password for user:', validatedData.email);
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const token = generateToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });
    console.log('Token generated for user:', user.email);

    // Return JSON response with cookie set
    // The client will handle the redirect after cookie is set
    const response = NextResponse.json({
      message: 'Login successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      redirect: '/dashboard',
    });

    setAuthCookie(response, token);
    
    // Debug: Check if cookie is actually set
    const cookieValue = response.cookies.get('token');
    console.log('Cookie in response:', cookieValue ? 'SET' : 'NOT SET');
    console.log('Cookie value length:', token.length);
    
    // Log response headers
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));
    
    return response;
  } catch (error: any) {
    console.error('Login error details:', error);
    if (error.name === 'ZodError') {
      return NextResponse.json({ error: 'Validation error', details: error.errors }, { status: 400 });
    }

    return NextResponse.json({ error: 'Internal server error', message: error.message }, { status: 500 });
  }
}

