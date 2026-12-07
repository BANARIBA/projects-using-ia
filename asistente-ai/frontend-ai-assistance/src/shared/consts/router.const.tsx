
import { AssistantPage } from "../../modules/assistant/pages/AssistantPage";
import { AudioToTextPage } from "../../modules/audio-to-text/pages/AudioToTextPage";
import { ImageGenerationPage } from "../../modules/image-generation/pages/ImageGenerationPage";
import { ImageTunningPage } from "../../modules/image-tunning/pages/ImageTunningPage";
import { OrthographyPage } from "../../modules/orthography/pages/OrthographyPage";
import { ProsConsPage } from "../../modules/pros-cons/pages/ProsConsPage";
import { ProsConsStreamPage } from "../../modules/pros-cons/pages/ProsConsStreamPage";
import { TextToAudioPage } from "../../modules/text-to-audio/pages/TextToAudio";
import { TranslatePage } from "../../modules/translate/pages/TranslatePage";
import type { MenuRoutesItem } from "../interfaces";

export const menuRoutes: MenuRoutesItem[] = [
  {
    to: "/orthography",
    icon: "fa-solid fa-spell-check",
    title: "Ortografía",
    description: "Corregir ortografía",
    component: <OrthographyPage />,
  },
  {
    to: "/pros-cons",
    icon: "fa-solid fa-code-compare",
    title: "Pros & Cons",
    description: "Comparar pros y contras",
    component: <ProsConsPage />,
  },
  {
    to: "/pros-cons-stream",
    icon: "fa-solid fa-water",
    title: "Como stream",
    description: "Con stream de mensajes",
    component: <ProsConsStreamPage />,
  },
  {
    to: "/translate",
    icon: "fa-solid fa-language",
    title: "Traducir",
    description: "Textos a otros idiomas",
    component: <TranslatePage />,
  },
  {
    to: "/text-to-audio",
    icon: "fa-solid fa-podcast",
    title: "Texto a audio",
    description: "Convertir texto a audio",
    component: <TextToAudioPage />,
  },
  {
    to: "/audio-to-text",
    icon: "fa-solid fa-comment-dots",
    title: "Audio a texto",
    description: "Convertir audio a texto",
    component: <AudioToTextPage />,
  },
  {
    to: "/image-generation",
    icon: "fa-solid fa-image",
    title: "Imágenes",
    description: "Generar imágenes",
    component: <ImageGenerationPage />,
  },
  {
    to: "/image-tunning",
    icon: "fa-solid fa-wand-magic",
    title: "Editar imagen",
    description: "Generación continua",
    component: <ImageTunningPage />,
  },
  {
    to: "/assistant",
    icon: "fa-solid fa-user",
    title: "Asistente",
    description: "Información del asistente",
    component: <AssistantPage />,
  },
];
