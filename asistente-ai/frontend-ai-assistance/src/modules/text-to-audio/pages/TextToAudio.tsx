import { useState } from "react";
import { GPTMessage } from "../../../shared/components/chat-bubbles/GPTMessage";
import { UserMessage } from "../../../shared/components/chat-bubbles/UserMessage";
import { TypingLoader } from "../../../shared/components/loaders/TypingLoader";
import { TextMessageBoxSelect } from "../../../shared/components/chat-input-boxes/TextMessageBoxSelect";
import { voices } from "../consts";
import { getTextToAudio } from "../services/text-to-audtio.service";
import { GPTAudioMessage } from "../../../shared/components/chat-bubbles/GPTAudioMessage";

const disclaimer: string = `
  Que audio quieres generar hoy?
  # Todo el audio generado es por IA
`

interface TextMessage {
  text: string;
  isGPT: boolean;
  type: 'text';
}

interface AudioMessage {
  text: string;
  isGPT: boolean;
  audioUrl: string;
  type: 'audio';
}

type Message = TextMessage | AudioMessage;

export const TextToAudioPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (text: string, selectedVoice: string) => {
    setIsLoading(true);
    setMessages((prevMessages) => [
      ...prevMessages,
      { text: text, isGPT: false, type: 'text' },
    ]);
    // TODO llamado a la API
    const { ok, message, audioUrl } = await getTextToAudio(text, selectedVoice);
    if (!ok) return;

    setMessages((prevMessages) => [
      ...prevMessages,
      { text: `${selectedVoice} - ${message}`, isGPT: true, type: 'audio', audioUrl: audioUrl },
    ]);
    setIsLoading(false);
    // TODO agregar el mensaje de isGPT en true
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Mensaje de bienvenida */}
          <GPTMessage text={disclaimer} />

          {/* Mensaje del usuario */}
          {messages.map((message, index) =>
            message.isGPT ? (
              message.type === 'audio'
                ?
                <GPTAudioMessage
                  key={index}
                  text={message.text}
                  audioUrl={message.audioUrl}
                />
                :
                <GPTMessage text={message.text} key={index} />
            ) : (
              <UserMessage key={index} text={message.text ?? 'Genera el audio del texto escrito a continuacion'} />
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
        onSendMessage={handlePost}
        placeholder="Escribe aqui lo que deseas"
        options={voices}
      />
    </div>
  );
};
