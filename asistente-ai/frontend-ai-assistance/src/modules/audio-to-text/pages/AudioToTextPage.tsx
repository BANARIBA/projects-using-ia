import { useState } from "react";
import { GPTMessage } from "../../../shared/components/chat-bubbles/GPTMessage";
import { UserMessage } from "../../../shared/components/chat-bubbles/UserMessage";
import { TypingLoader } from "../../../shared/components/loaders/TypingLoader";
import { TextMessageBoxFile } from "../../../shared/components/chat-input-boxes/TextMessageBoxFile";
import { generateTextFromAudioFile } from "../services/audio-to-text.service";

interface Message {
  text: string;
  isGPT: boolean;
}

export const AudioToTextPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (text: string, audioFile: File) => {
    setIsLoading(true);
    setMessages((prevMessages) => [
      ...prevMessages,
      { text: text, isGPT: false },
    ]);
    // TODO: llamado a la API
    const resp = await generateTextFromAudioFile(audioFile, text);

    if (!resp) return;
    const gtpMessage: string = `## Transcripción\n**Duracion:** ${Math.round(resp.duration)} segundos.\n### El texto es:\n\n${resp.text}`.trim();
    setMessages((prev) => [
      ...prev,
      { text: gtpMessage, isGPT: true },
    ]);

    for (const segment of resp.segments) {
      const segmentMessage: string = `\n**De ${Math.round(segment.start)} a ${Math.round(segment.end)} segundos:**\n${segment.text.padStart(1, ' ')}`.trim();
      setMessages((prev) => [
        ...prev,
        { text: segmentMessage, isGPT: true },
      ]);
    }

    setIsLoading(false);
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Mensaje de bienvenida */}
          <GPTMessage text="Hola, que audio quieres traducir a texto el dia de hoy?." />

          {/* Mensaje del usuario */}
          {messages.map((message, index) =>
            message.isGPT ? (
              <GPTMessage key={index} text={message.text} />
            ) : (
              <UserMessage key={index} text={message.text === '' ? 'Transcribe el siguiente audio' : message.text} />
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

      <TextMessageBoxFile
        onSendMessage={handlePost}
        placeholder="Escribe aqui lo que deseas"
        accept="audio/*"
      />
    </div>
  );
};
