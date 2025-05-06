export const AUTH_ERRORS = {
  INVALID_CREDENTIALS: "Email ou senha incorretos.",
  USER_NOT_FOUND: "Usuário não encontrado.",
  EMAIL_IN_USE: "Este email já está em uso.",
  WEAK_PASSWORD: "A senha deve ter pelo menos 6 caracteres.",
  INVALID_EMAIL: "Email inválido.",
  DEFAULT: "Ocorreu um erro. Tente novamente.",
}

export const AUTH_VALIDATIONS = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  MIN_PASSWORD_LENGTH: 6,
}

export const AUTH_MESSAGES = {
  LOGIN_SUCCESS: "Login realizado com sucesso!",
  REGISTER_SUCCESS: "Usuário cadastrado com sucesso!",
  LOGOUT_SUCCESS: "Logout realizado com sucesso!",
  PASSWORD_RESET_SENT: "Email de redefinição de senha enviado!",
} 