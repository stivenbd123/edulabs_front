// Lee la variable de entorno para producción, o usa localhost por defecto
export const API_URL = import.meta.env.PUBLIC_API_URL || 'http://localhost:8000/api';