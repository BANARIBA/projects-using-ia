import type { OrthographyCheckResponse } from "../types";

export const getOrthographyCorrection = async (prompt: string): Promise<OrthographyCheckResponse> => {
    const resp = await fetch(`${import.meta.env.VITE_ASSISTANCE_BACKEND_API_URL}/orthography-check`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
    });

    if (!resp.ok) throw new Error('No se pudo realizar la correccion ortografica');

    const data: OrthographyCheckResponse = await resp.json() as OrthographyCheckResponse;

    return data;
}