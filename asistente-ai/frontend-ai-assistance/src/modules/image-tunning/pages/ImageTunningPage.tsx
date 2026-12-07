import { useState } from "react";
import { GPTMessage } from "../../../shared/components/chat-bubbles/GPTMessage";
import { UserMessage } from "../../../shared/components/chat-bubbles/UserMessage";
import { TypingLoader } from "../../../shared/components/loaders/TypingLoader";
import { TextMessageBox } from "../../../shared/components/chat-input-boxes/TextMessageBox";
// import { GPTMessageImage } from "../../../shared/components/chat-bubbles/GPTMessageImage";
import { generateTunningImage } from "../services/image-tunning.service";
import { generateImage } from "../../image-generation/services/image-generation.service";
import { GPTMessageSelectedImage } from "../../../shared/components/chat-bubbles/GPTMessageSelectedImage";

interface Message {
  text: string;
  isGPT: boolean;
  info?: {
    imageUrl: string;
    alt: string;
  },
}

export const ImageTunningPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      isGPT: true,
      text: 'Imagen Base',
      info: {
        alt: '',
        imageUrl: 'http://localhost:3000/api/image-generation/generate-image/b3e47431-ec9f-4c98-a04a-ff9a64e76647.png'
      }
    }
  ]);
  const [originalImageAndMask, setOriginalImageAndMask] = useState({
    original: undefined as string | undefined,
    mask: undefined as string | undefined,
  });

  const handleVariation = async () => {
    setIsLoading(true);
    const resp = await generateTunningImage(originalImageAndMask.original!);
    setIsLoading(true);
    if (!resp) return;
    setMessages((prev) => [...prev, { text: 'Variacion generada', isGPT: true, info: { imageUrl: resp.url, alt: resp.alt } }])
  }

  const handlePost = async (text: string) => {
    setIsLoading(true);
    setMessages((prevMessages) => [
      ...prevMessages,
      { text: text, isGPT: false },
    ]);
    // TODO: llamado a la API
    const { original, mask } = originalImageAndMask;
    const imageInfo = await generateImage(text, original, mask);
    if (!imageInfo) return setMessages((prev) => [...prev, { text: 'No se pudo generar la imagen', isGPT: true }])

    setIsLoading(false);
    // TODO: agregar el mensaje de isGPT en true
    setMessages((prev) => [...prev, { text: text, isGPT: true, info: { imageUrl: imageInfo.url, alt: imageInfo.alt } }]);
  };

  return (
    <>
      {
        originalImageAndMask.original && (
          <div className="fixed flex flex-col items-center top-10 right-10 fade-in">
            <span>Editando</span>
            <img src={originalImageAndMask.mask ?? originalImageAndMask.original} alt="Imagen Original" className="border rounded-xl w-36 h-36 object-contain" />
            <button className="btn-primary mt-2" onClick={handleVariation}>Generar variacion</button>
          </div>
        )
      }
      <div className="chat-container">
        <div className="chat-messages">
          <div className="grid grid-cols-12 gap-y-2">
            {/* Mensaje de bienvenida */}
            <GPTMessage text="Hola, que imagen deseas generar el dia de hoy?." />

            {/* Mensaje del usuario */}
            {messages.map((message, index) =>
              message.isGPT ? (
                <GPTMessageSelectedImage 
                  key={index} 
                  text={message.text} 
                  imageUrl={message.info!.imageUrl} 
                  alt={message.info!.alt} 
                  onImageSelected={(url) => setOriginalImageAndMask({
                    /*original: url,*/
                    original: message.info?.imageUrl,
                    mask: url,
                  })}  
                />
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
    </>
  );
};
