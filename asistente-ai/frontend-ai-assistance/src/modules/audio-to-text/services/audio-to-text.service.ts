import type { TextFromAudioResponse } from "../interfaces";

export const generateTextFromAudioFile = async (audioFile: File, prompt?: string): Promise<TextFromAudioResponse> => {
    try {
        const formData: FormData = new FormData();
        formData.append('file', audioFile);
        formData.append('prompt', prompt ?? 'Manten todos los signos de puntuacion');

        const resp = await fetch(`${import.meta.env.VITE_ASSISTANCE_BACKEND_API_URL}/audio-to-text/generate-text`, {
            method: 'POST',
            body: formData,
        });
        const respToJSON: TextFromAudioResponse = await resp.json() as TextFromAudioResponse;
        return respToJSON;

    } catch (error) {
        throw new Error(`No se pudo transcribir el audio: ${error}`);
    }
}