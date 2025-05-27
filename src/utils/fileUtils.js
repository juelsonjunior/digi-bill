import crypto from 'crypto';

export const generateRandomFileName = (originalName) => {
    // Gera um hash aleatório de 16 caracteres
    const randomHash = crypto.randomBytes(8).toString('hex');
    
    // Obtém a extensão do arquivo original
    const extension = originalName.split('.').pop();
    
    // Retorna o nome do arquivo no formato: hash_aleatorio.extensao
    return `${randomHash}.${extension}`;
}; 