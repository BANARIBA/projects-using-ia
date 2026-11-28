export const getTranslation = async (prompt: string, lang: string): Promise<{
    ok: boolean, message: string
}> => {
    const resp = await fetch(`${import.meta.env.VITE_ASSISTANCE_BACKEND_API_URL}/translate/generate-translation`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt, lang }),
    });
    if (!resp.ok) return {
        ok: false,
        message: 'No se pudo generar la traduccion'
    }
    const data = await resp.text() as string;
    return {
        ok: false,
        message: data,
    };
}