const config = {
    mode: import.meta.env.MODE || "",
    viteApiUrlLocal: import.meta.env.VITE_API_URL || "",
    viteApiUrlProduction: import.meta.env.VITE_API_URL_PRODUCTION || "",
}

export default config;