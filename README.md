# Edu Labs Help Desk API - Backend

Este repositorio contiene la API REST que gestiona el núcleo del sistema Help Desk para **Edu Labs**. Procesa la persistencia de datos, el control de estados de tickets, el historial de auditoría y la integración con modelos de Inteligencia Artificial.

## 🛠️ Stack Tecnológico
- **Framework:** Laravel 11+ (PHP 8.4)
- **Base de Datos:** SQLite (Autocontenida, óptima para portabilidad)
- **Autenticación:** Laravel Sanctum
- **IA:** Integración directa con la API de Gemini (Generative AI)

## 📌 Supuestos y Decisiones de Arquitectura
1. **Persistencia Ligera (SQLite):** Se optó por SQLite para garantizar que el prototipo sea 100% portable y autocontenido, eliminando la sobrecarga de infraestructura de un motor relacional pesado en la etapa de MVP.
2. **Estructuración Estricta de IA:** El controlador de IA utiliza prompts maquetados para forzar respuestas en formato JSON nativo. Esto mitiga las alucinaciones del modelo.
3. **Historial Automático:** Se implementó un flujo de registro síncrono en los controladores para garantizar que cada cambio de estado escriba de forma atómica en la tabla de auditoría.

## ⚙️ Variables de Entorno Requeridas
El archivo `.env` debe configurarse con las claves básicas de Laravel, conexión a base de datos (`DB_DATABASE=/app/database/database.sqlite` para producción) y la clave de IA: `GEMINI_API_KEY`.

## 🚀 Despliegue
La API se encuentra desplegada y operativa en **Railway**.