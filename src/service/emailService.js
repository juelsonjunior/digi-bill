import axios from 'axios';

export const sendWelcomeEmail = async (email, name) => {
    try {
        await axios.post('/api/send-email', { email, name });
        console.log('Email de boas-vindas enviado com sucesso para:', email);
    } catch (error) {
        console.error('Erro ao enviar email de boas-vindas:', error);
        throw new Error('Erro ao enviar email de boas-vindas');
    }
}; 