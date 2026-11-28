export const getProsConsComparison = async (prompt: string): Promise<string> => {
    const resp = await fetch(`${import.meta.env.VITE_ASSISTANCE_BACKEND_API_URL}/pro-vs-con-discusser`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: prompt }),
    });
    if (!resp.ok) throw new Error('No se pudo realizar la comparacion pros vs contras');
    const data = await resp.text();
    return data;
}

export const getProsConsStreamComparison = async (prompt: string): Promise<ReadableStreamDefaultReader<Uint8Array<ArrayBuffer>> | null> => {
    try {
        const resp = await fetch(`${import.meta.env.VITE_ASSISTANCE_BACKEND_API_URL}/pro-vs-con-discusser/stream-content`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ prompt: prompt }),
        });

        if (!resp.ok) throw new Error('No se pudo realizar la comparacion');

        const reader = resp.body?.getReader();
        if (!reader) {
            console.log('No se pudo realizar el reader');
            return null;
        }
        return reader;
        // const decoder = new TextDecoder();
        // let text = '';
        // while (true) {
        //     const { value, done } = await reader.read();
        //     if (done) {
        //         break;
        //     }
        //     const decodedChunk = decoder.decode(value, { stream: true });
        //     text += decodedChunk;
        //     console.log(text);
        // }
    } catch (error) {
        console.log(error);
        return null;
    }
}

export async function* getProsConsStreamComparisonGeneratorFunction(prompt: string, abortSignal: AbortSignal): AsyncGenerator<string, null | undefined, unknown> {
    try {
        const resp = await fetch(`${import.meta.env.VITE_ASSISTANCE_BACKEND_API_URL}/pro-vs-con-discusser/stream-content`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ prompt: prompt }),
            signal: abortSignal,
        });

        if (!resp.ok) throw new Error('No se pudo realizar la comparacion');

        const reader = resp.body?.getReader();
        if (!reader) {
            console.log('No se pudo realizar el reader');
            return null;
        }
        const decoder = new TextDecoder();
        let text = '';
        while (true) {
            const { value, done } = await reader.read();
            if (done) {
                break;
            }
            const decodedChunk = decoder.decode(value, { stream: true });
            text += decodedChunk;
            yield text;
        }
    } catch (error) {
        console.log(error);
        return null;
    }
}