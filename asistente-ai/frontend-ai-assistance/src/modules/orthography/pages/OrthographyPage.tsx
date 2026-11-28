import { useState } from "react";
import { GPTMessage } from "../../../shared/components/chat-bubbles/GPTMessage";
import { UserMessage } from "../../../shared/components/chat-bubbles/UserMessage";
import { TypingLoader } from "../../../shared/components/loaders/TypingLoader";
import { TextMessageBox } from "../../../shared/components/chat-input-boxes/TextMessageBox";
import { getOrthographyCorrection } from "../services/orthography.services";
import type { OrthographyCheckResponse } from "../types";
import { GPTOrthographyMessage } from "../../../shared/components/chat-bubbles/GPTOrthographyMessage";

interface Message {
  text: string;
  isGPT: boolean;
  info?: OrthographyCheckResponse;
}

export const OrthographyPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (text: string) => {
    setIsLoading(true);
    setMessages((prevMessages) => [
      ...prevMessages,
      { text: text, isGPT: false },
    ]);
    // TODO llamado a la API
    const data = await getOrthographyCorrection(text);
    if (!data) {
      setMessages((prevMessages) => [
        ...prevMessages,
        { text: 'No se pudo realizar la correccion ortografica', isGPT: false },
      ]);
    } else {
      setMessages((prevMessages) => [
        ...prevMessages,
        { text: data.message, isGPT: true, info: data },
      ]);
    }
    setIsLoading(false);
    // TODO agregar el mensaje de isGPT en true
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Mensaje de bienvenida */}
          <GPTMessage text="Hola, puedes escribir tu texto en spanish y te ayudo con las correcciones." />

          {/* Mensaje del usuario */}
          {messages.map((message, index) =>
            message.isGPT ? (
              <GPTOrthographyMessage info={message.info as OrthographyCheckResponse} />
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
