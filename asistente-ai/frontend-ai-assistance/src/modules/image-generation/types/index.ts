export type ImageGenerationResponse = {
    url: string;
    localPath: string;
    revised_prompt: string | undefined;
}
export type Image = {
    url: string;
    alt: string;
}
