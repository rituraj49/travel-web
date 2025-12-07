/// <reference types="vite/client" />


export const config = {
    api_url: import.meta.env.VITE_API_BACKEND_URL,
    chatbot_url: import.meta.env.VITE_API_CHATBOT_URL,
    app_name: import.meta.env.VITE_APP_NAME
}