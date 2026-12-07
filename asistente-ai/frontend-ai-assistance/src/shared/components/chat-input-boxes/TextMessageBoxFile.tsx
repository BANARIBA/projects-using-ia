import type React from "react";
import { useRef, useState } from "react";

interface Props {
  onSendMessage: (message: string, file: File) => void;
  placeholder?: string;
  accept?: string;
}

export const TextMessageBoxFile = ({
  onSendMessage,
  placeholder = "",
  accept,
}: Props) => {
  const [message, setMessage] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null | undefined>(
    null,
  );
  const inputFileRef = useRef<HTMLInputElement>(null);
  const handleSendMessage = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    // if (!message || message.trim().length === 0) return;
    if (!selectedFile) return;
    onSendMessage(message, selectedFile);
    setMessage("");
    setSelectedFile(null);
  };
  return (
    <form
      className="flex flex-row items-center h-16 rounded-xl w-full px-4 bg-white"
      onSubmit={handleSendMessage}
    >
      <div className="mr-3">
        <button
          type="button"
          className="flex items-center justify-center text-gray-400 hover:text-gray-600"
          onClick={() => inputFileRef.current?.click()}
        >
          <i className="fa-solid fa-paperclip text-xl"></i>
        </button>
        <input
          type="file"
          name="file"
          id="file"
          ref={inputFileRef}
          accept={accept}
          onChange={(e) => setSelectedFile(e.target.files?.item(0))}
          hidden
        />
      </div>
      <div className="grow">
        <div className="relative w-full">
          <input
            type="text"
            autoFocus
            name="message"
            id="message"
            className="flex w-full border rounded-xl text-gray-800 focus:outline-none focus:border-indigo-300 pl-4 h-10 bg-white"
            placeholder={placeholder}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
      </div>
      <div className="ml-4">
        <button className="btn-primary" disabled={!selectedFile}>
          {!selectedFile ? (
            <span className="mr-2">Enviar</span>
          ) : (
            <span className="mr-2">
              {selectedFile.name.substring(0, 15) + "..."}
            </span>
          )}

          <i className="fa-regular fa-paper-plane"></i>
        </button>
      </div>
    </form>
  );
};
