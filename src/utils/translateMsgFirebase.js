export function translateMsgFirebase(codeError) {
  const messages = {
    "auth/weak-password": "A senha deve ter pelo menos 6 caracteres.",
    "auth/email-already-in-use": "Este email já está em uso.",
    "auth/invalid-email": "Formato de email inválido.",
    "auth/user-not-found": "Usuário não encontrado.",
    "auth/wrong-password": "Senha incorreta. Tente novamente.",
    "auth/popup-closed-by-user":
      "O login foi cancelado. Por favor, tente novamente.",
  };

  return (
    messages[codeError] ||
    "Ocorreu um erro inesperado. Por favor, tente novamente."
  );
}
