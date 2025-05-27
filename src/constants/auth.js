export const AUTH_ERRORS = {
  INVALID_CREDENTIALS: "Email ou senha incorretos. Por favor, verifique suas credenciais e tente novamente.",
  USER_NOT_FOUND: "Não encontramos uma conta com este email. Verifique o email ou crie uma nova conta.",
  EMAIL_IN_USE: "Este email já está sendo usado por outra conta. Tente fazer login ou use outro email.",
  WEAK_PASSWORD: "A senha deve ter pelo menos 6 caracteres para maior segurança.",
  INVALID_EMAIL: "Por favor, insira um endereço de email válido (exemplo: usuario@email.com).",
  DEFAULT: "Desculpe, ocorreu um erro inesperado. Por favor, tente novamente mais tarde.",
}

export const AUTH_VALIDATIONS = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  MIN_PASSWORD_LENGTH: 6,
}

export const AUTH_MESSAGES = {
  LOGIN_SUCCESS: "Login realizado com sucesso! Bem-vindo(a) de volta!",
  REGISTER_SUCCESS: "Conta criada com sucesso! Agora você pode fazer login.",
  LOGOUT_SUCCESS: "Logout realizado com sucesso! Até logo!",
  PASSWORD_RESET_SENT: "Email de redefinição de senha enviado! Verifique sua caixa de entrada.",
} 