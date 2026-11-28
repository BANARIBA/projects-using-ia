import { useState } from "react";
import { GPTMessage } from "../components/chat-bubbles/GPTMessage";
import { UserMessage } from "../components/chat-bubbles/UserMessage";
import { TypingLoader } from "../components/loaders/TypingLoader";
import { TextMessageBox } from "../components/chat-input-boxes/TextMessageBox";

interface Message {
  text: string;
  isGPT: boolean;
}

export const ChatTemplate = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (text: string) => {
    setIsLoading(true);
    setMessages((prevMessages) => [
      ...prevMessages,
      { text: text, isGPT: false },
    ]);
    // TODO llamado a la API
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
              <GPTMessage key={index} text={"esto es de open ai"} />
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
