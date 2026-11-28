import { useRef, useState } from "react";
import { GPTMessage } from "../../../shared/components/chat-bubbles/GPTMessage";
import { UserMessage } from "../../../shared/components/chat-bubbles/UserMessage";
import { TypingLoader } from "../../../shared/components/loaders/TypingLoader";
import { TextMessageBox } from "../../../shared/components/chat-input-boxes/TextMessageBox";
import { getProsConsStreamComparisonGeneratorFunction } from "../services/pros-cons.service";
// import { getProsConsStreamComparison } from "../services/pros-cons.service";

interface Message {
  text: string;
  isGPT: boolean;
}

export const ProsConsStreamPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const abortControllerRef = useRef(new AbortController());
  const isRunning = useRef(false);

  const handlePost = async (text: string) => {
    if (isRunning.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = new AbortController();
    }
    setIsLoading(true);
    isRunning.current = true;
    setMessages((prevMessages) => [
      ...prevMessages,
      { text: text, isGPT: false },
    ]);

    // TODO llamado a la API
    /*const reader = await getProsConsStreamComparison(text); 
    // TODO agregar el mensaje de isGPT en true
    if (!reader) {
      setIsLoading(false);  
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          text: 'No se pudo realizar la comparación, por favor intente más tarde.',
          isGPT: true,
        },
      ]);
      return;
    }
    setIsLoading(false);
    const decoder = new TextDecoder();
    let message: string = '';
    setMessages((messages) => [...messages, { text: message, isGPT: true }]);
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      const decodedChunk = decoder.decode(value, { stream: true });
      message += decodedChunk;
      setMessages((messages) => {
        const newMessages = [...messages];
        newMessages[newMessages.length - 1].text = message;
        return newMessages;
      });
    }*/
    const stream = getProsConsStreamComparisonGeneratorFunction(text, abortControllerRef.current.signal);
    setMessages((messages) => [...messages, { text: '', isGPT: true }]);

    let isFirstChunk = true;

    for await (const chunkText of stream) {
      if (isFirstChunk) {
        setIsLoading(false);
        isFirstChunk = false;
      }

      setMessages((messages) => {
        const newMessages = [...messages];
        newMessages[newMessages.length - 1].text = chunkText;
        return newMessages;
      });
    }
    isRunning.current = false;
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Mensaje de bienvenida */}
          <GPTMessage text="Que deseas comparar hoy?." />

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
