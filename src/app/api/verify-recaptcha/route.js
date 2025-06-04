import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request) {
  try {
    const { token } = await request.json();

    const { data } = await axios.post("https://www.google.com/recaptcha/api/siteverify", 
      `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    
    if (!data.success) {
      return NextResponse.json(
        { error: "Falha na verificação do reCAPTCHA" },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erro na verificação do reCAPTCHA:", error);
    return NextResponse.json(
      { error: "Erro na verificação do reCAPTCHA" },
      { status: 500 }
    );
  }
} 