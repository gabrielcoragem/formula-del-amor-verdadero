// Configuración de la cuenta / suscripción.
// STRIPE_PORTAL_URL: enlace de inicio de sesión del Portal de Clientes de Stripe
// (Stripe → Configuración → Facturación → Portal de clientes → "Activar enlace").
// Se define en Vercel como variable de entorno VITE_STRIPE_PORTAL_URL.
export const STRIPE_PORTAL_URL = import.meta.env.VITE_STRIPE_PORTAL_URL || ''

// Email de soporte (EJEMPLO ficticio: reemplazar por el real antes de lanzar).
export const SUPPORT_EMAIL = import.meta.env.VITE_SUPPORT_EMAIL || 'soporte@formuladelamorverdadero.com'

export const PLAN_NAME = 'Fórmula del Amor Verdadero'
export const PLAN_PRICE = '$27'
