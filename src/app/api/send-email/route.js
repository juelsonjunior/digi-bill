import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
    },
});

export async function POST(request) {
    try {
        const { email, name } = await request.json();

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Bem-vindo ao DigiBill! 🎉',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                    <h1 style="color: #2563eb; text-align: center;">Bem-vindo ao DigiBill!</h1>
                    
                    <p style="font-size: 16px; line-height: 1.6; color: #333;">
                        Olá ${name},
                    </p>
                    
                    <p style="font-size: 16px; line-height: 1.6; color: #333;">
                        É com grande satisfação que damos as boas-vindas a você em nossa plataforma! 
                        Agradecemos por escolher o DigiBill para suas compras.
                    </p>
                    
                    <p style="font-size: 16px; line-height: 1.6; color: #333;">
                        Aqui você encontrará uma experiência única de compras, com produtos de alta qualidade 
                        e um atendimento excepcional.
                    </p>
                    
                    <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h2 style="color: #2563eb; margin-top: 0;">O que você pode fazer agora?</h2>
                        <ul style="color: #333;">
                            <li>Explorar nossa seleção de produtos</li>
                            <li>Adicionar itens ao seu carrinho</li>
                            <li>Realizar sua primeira compra</li>
                            <li>Configurar seu perfil</li>
                        </ul>
                    </div>
                    
                    <p style="font-size: 16px; line-height: 1.6; color: #333;">
                        Se precisar de qualquer ajuda, nossa equipe de suporte está sempre pronta para ajudar!
                    </p>
                    
                    <p style="font-size: 16px; line-height: 1.6; color: #333;">
                        Aproveite sua experiência de compras!
                    </p>
                    
                    <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
                        <p style="color: #6b7280; font-size: 14px;">
                            Atenciosamente,<br>
                            Equipe DigiBill
                        </p>
                    </div>
                </div>
            `,
        };

        await transporter.sendMail(mailOptions);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Erro ao enviar email:', error);
        return NextResponse.json(
            { error: 'Erro ao enviar email' },
            { status: 500 }
        );
    }
} 