import formidable from 'formidable';
import fs from 'fs';
import path from 'path';
import { generateRandomFileName } from '@/utils/fileUtils';

export const config = {
    api: {
        bodyParser: false,
    },
};

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Método não permitido' });
    }

    try {
        // Determinar a pasta de destino baseada no tipo de upload
        const uploadType = req.query.type || 'products';
        const uploadDir = path.join(process.cwd(), 'public', uploadType);

        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        const form = formidable({
            uploadDir,
            keepExtensions: true,
            multiples: false,
        });

        form.parse(req, (err, fields, files) => {
            if (err) {
                console.error('Erro no parse:', err);
                return res.status(500).json({ error: 'Erro ao processar upload' });
            }

            const file = files.file;
            if (!file || !file[0]) {
                return res.status(400).json({ error: 'Nenhum arquivo enviado' });
            }

            const uploadedFile = file[0];
            if (!uploadedFile.filepath) {
                return res.status(400).json({ error: 'Caminho do arquivo inválido' });
            }

            // Gera um nome aleatório para o arquivo
            const randomFileName = generateRandomFileName(uploadedFile.originalFilename);
            const newPath = path.join(uploadDir, randomFileName);

            fs.rename(uploadedFile.filepath, newPath, (err) => {
                if (err) {
                    console.error('Erro ao mover arquivo:', err);
                    return res.status(500).json({ error: 'Erro ao salvar arquivo' });
                }
                res.status(200).json({ fileName: randomFileName });
            });
        });
    } catch (error) {
        console.error('Erro no handler:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
} 