import type { Image, ImageGenerationResponse } from "../types";

export const generateImage = async (prompt: string, originalImage?: string, maskImage?: string): Promise<Image> => {
    try {
        const resp = await await fetch(`${import.meta.env.VITE_ASSISTANCE_BACKEND_API_URL}/image-generation/generate-image`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                prompt,
                originalImage,
                maskImage,
            }),
        });
        const { url, revised_prompt: alt = '' } = await resp.json() as ImageGenerationResponse;
        return {
            url,
            alt,
        }
    } catch (error) {
        throw new Error(`Ha ocurrido un error en la generacion de la imagen: ${error}`);
    }
}