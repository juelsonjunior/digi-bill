export const sendWelcomeEmail = async (email, name) => {
    try {
        const response = await fetch('/api/send-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, name }),
        });

        if (!response.ok) {
            throw new Error('Erro ao enviar email de boas-vindas');
        }

        console.log('Email de boas-vindas enviado com sucesso para:', email);
    } catch (error) {
        console.error('Erro ao enviar email de boas-vindas:', error);
        throw new Error('Erro ao enviar email de boas-vindas');
    }
}; 