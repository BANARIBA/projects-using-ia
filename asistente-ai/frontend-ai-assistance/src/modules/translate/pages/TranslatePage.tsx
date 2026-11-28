import { useState } from "react";
import { TypingLoader } from "../../../shared/components/loaders/TypingLoader";
import { GPTMessage } from "../../../shared/components/chat-bubbles/GPTMessage";
import { UserMessage } from "../../../shared/components/chat-bubbles/UserMessage";
import { TextMessageBoxSelect } from "../../../shared/components/chat-input-boxes/TextMessageBoxSelect";
import { languages } from "../consts";
import { getTranslation } from "../services/translations.service";

interface Message {
  text: string;
  isGPT: boolean;
}

export const TranslatePage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (text: string, selectedOption: string) => {
    setIsLoading(true);
    setMessages((prevMessages) => [
      ...prevMessages,
      { text: text, isGPT: false },
    ]);
    // TODO llamado a la API
    const newMessage: string = `Traduce: "${text}" al siguiente idioma "${selectedOption}"`;
    const traduction = await getTranslation(newMessage, selectedOption);
    setMessages((prevMessages) => [
      ...prevMessages,
      { text: traduction.message, isGPT: true },
    ]);
    
    setIsLoading(false);
    // TODO agregar el mensaje de isGPT en true
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Mensaje de bienvenida */}
          <GPTMessage text="Que quieres que traduzca el dia de hoy?" />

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

      <TextMessageBoxSelect
        placeholder="Escribe lo que deseas traducir aqui"
        onSendMessage={handlePost} 
        options={languages}
      />
    </div>
  );
};
