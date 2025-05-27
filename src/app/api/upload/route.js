import { NextResponse } from 'next/server';
import formidable from 'formidable';
import fs from 'fs';
import path from 'path';
import { generateRandomFileName } from '@/utils/fileUtils';

export async function POST(request) {
    try {
        const formData = await request.formData();
        const file = formData.get('file');
        const type = request.nextUrl.searchParams.get('type') || 'products';

        if (!file) {
            return NextResponse.json(
                { error: 'Nenhum arquivo enviado' },
                { status: 400 }
            );
        }

        const uploadDir = path.join(process.cwd(), 'public', type);

        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const randomFileName = generateRandomFileName(file.name);
        const newPath = path.join(uploadDir, randomFileName);

        await fs.promises.writeFile(newPath, buffer);

        return NextResponse.json({ fileName: randomFileName });
    } catch (error) {
        console.error('Erro no handler:', error);
        return NextResponse.json(
            { error: 'Erro interno do servidor' },
            { status: 500 }
        );
    }
} 