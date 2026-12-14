// Configuración de la cuenta / suscripción.
// Cuenta Link (de Stripe) de la clienta: inicia sesión con su email y en la sección
// "Recurring" ve todas sus suscripciones pagadas con Stripe/Link y puede cancelarlas.
// Se puede sobrescribir en Vercel con VITE_SUBSCRIPTIONS_URL.
export const SUBSCRIPTIONS_URL = import.meta.env.VITE_SUBSCRIPTIONS_URL || 'https://app.link.com'

// Email de soporte (EJEMPLO ficticio: reemplazar por el real antes de lanzar).
export const SUPPORT_EMAIL = import.meta.env.VITE_SUPPORT_EMAIL || 'soporte@formuladelamorverdadero.com'

export const PLAN_NAME = 'Fórmula del Amor Verdadero'
export const PLAN_PRICE = '$27'
