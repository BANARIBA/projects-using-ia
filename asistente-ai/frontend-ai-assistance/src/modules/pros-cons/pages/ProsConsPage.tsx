import { useState } from "react";
import { GPTMessage } from "../../../shared/components/chat-bubbles/GPTMessage";
import { UserMessage } from "../../../shared/components/chat-bubbles/UserMessage";
import { TypingLoader } from "../../../shared/components/loaders/TypingLoader";
import { TextMessageBox } from "../../../shared/components/chat-input-boxes/TextMessageBox";
import { getProsConsComparison } from "../services/pros-cons.service";

interface Message {
  text: string;
  isGPT: boolean;
}

export const ProsConsPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (text: string) => {
    setIsLoading(true);
    setMessages((prevMessages) => [
      ...prevMessages,
      { text: text, isGPT: false },
    ]);

    try {
      const data = await getProsConsComparison(text);

      if (!data) {
        throw new Error("No data returned");
      }

      setMessages((prevMessages) => [
        ...prevMessages,
        { text: data, isGPT: true },
      ]);
    } catch (error) {
      // Mensaje de error actualizado y controlado
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          text: 'No se pudo realizar la comparación, por favor intente más tarde.',
          isGPT: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Mensaje de bienvenida */}
          <GPTMessage text="Puedes escribir lo que sea que quieres que compare y te dare mis puntos de vista." />

          {/* Mensaje del usuario */}
          {messages.map((message, index) =>
            message.isGPT ? (
              <GPTMessage key={index} text={message.text} />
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
