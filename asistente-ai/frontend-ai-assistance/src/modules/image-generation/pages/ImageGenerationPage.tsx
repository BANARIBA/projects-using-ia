import { useState } from "react";
import { GPTMessage } from "../../../shared/components/chat-bubbles/GPTMessage";
import { UserMessage } from "../../../shared/components/chat-bubbles/UserMessage";
import { TypingLoader } from "../../../shared/components/loaders/TypingLoader";
import { TextMessageBox } from "../../../shared/components/chat-input-boxes/TextMessageBox";
import { generateImage } from "../services/image-generation.service";
import { GPTMessageImage } from "../../../shared/components/chat-bubbles/GPTMessageImage";

interface Message {
  text: string;
  isGPT: boolean;
  info?: {
    imageUrl: string;
    alt: string;
  },
}

export const ImageGenerationPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (text: string) => {
    setIsLoading(true);
    setMessages((prevMessages) => [
      ...prevMessages,
      { text: text, isGPT: false },
    ]);
    // TODO: llamado a la API
    const imageInfo = await generateImage(text);
    if (!imageInfo) return setMessages((prev) => [...prev, { text: 'No se pudo generar la imagen', isGPT: true }])

    setIsLoading(false);
    // TODO: agregar el mensaje de isGPT en true
    setMessages((prev) => [...prev, { text: text, isGPT: true, info: { imageUrl: imageInfo.url, alt: imageInfo.alt } }]);
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Mensaje de bienvenida */}
          <GPTMessage text="Hola, que imagen deseas generar el dia de hoy?." />

          {/* Mensaje del usuario */}
          {messages.map((message, index) =>
            message.isGPT ? (
              <GPTMessageImage key={index} text={message.text} imageUrl={message.info!.imageUrl} alt={message.info!.alt} />
            ) : (
              <UserMessage key={index} text={message.text} />
            ),
          )}

          {isLoading && (
            <div className="col-start-1 col-end-12 fade-in">
              {/* Loaders de escritura */}
              <TypingLoader />
            </div>
          )}
        </div>
      </div>

      <TextMessageBox
        onSendMessage={(message) => handlePost(message)}
        placeholder="Escribe aqui lo que deseas"
        disabledCorrections
      />
    </div>
  );
};
