export const getTextToAudio = async (prompt: string, voice: string): Promise<{
    ok: boolean;
    audioUrl: string;
    message: string;
}> => {
    try {
        const resp = await fetch(`${import.meta.env.VITE_ASSISTANCE_BACKEND_API_URL}/text-to-audio/generate-audio`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ prompt: prompt, voice: voice }),
        });
        if (!resp.ok) throw new Error('No se pudo realizar la generacion del audio');
        const audioFile = await resp.blob();
        const audioUrl = URL.createObjectURL(audioFile);
        return {
            ok: true,
            audioUrl: audioUrl,
            message: prompt,
        };
    } catch (error) {
        return {
            ok: true,
            audioUrl: `${error}`,
            message: '',
        };
    }
}