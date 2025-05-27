export function translateMsgFirebase(codeError) {
  const messages = {
    "auth/weak-password": "A senha deve ter pelo menos 6 caracteres para maior segurança.",
    "auth/email-already-in-use": "Este email já está sendo usado por outra conta. Tente fazer login ou use outro email.",
    "auth/invalid-email": "Por favor, insira um endereço de email válido (exemplo: usuario@email.com).",
    "auth/user-not-found": "Não encontramos uma conta com este email. Verifique o email ou crie uma nova conta.",
    "auth/wrong-password": "Senha incorreta. Por favor, verifique sua senha e tente novamente.",
    "auth/popup-closed-by-user": "O login foi cancelado. Por favor, tente novamente para continuar.",
    "auth/network-request-failed": "Erro de conexão. Verifique sua internet e tente novamente.",
    "auth/too-many-requests": "Muitas tentativas de login. Por favor, aguarde alguns minutos e tente novamente.",
    "auth/operation-not-allowed": "Operação não permitida. Por favor, contate o suporte.",
    "auth/user-disabled": "Esta conta foi desativada. Por favor, contate o suporte.",
  };

  return (
    messages[codeError] ||
    "Desculpe, ocorreu um erro inesperado. Por favor, tente novamente mais tarde."
  );
}
