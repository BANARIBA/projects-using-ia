import type React from "react";
import { useState } from "react";

interface Props {
  onSendMessage: (message: string, selectedOption: string) => void;
  placeholder?: string;
  options: { id: string; text: string }[];
}

export const TextMessageBoxSelect = ({
  onSendMessage,
  placeholder = "",
  options,
}: Props) => {
  const [message, setMessage] = useState<string>("");
  const [selectedOption, setSelectedOption] = useState<string>("");
  const handleSendMessage = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!message || message.trim().length === 0) return;
    if (selectedOption.trim() === "") return;
    onSendMessage(message, selectedOption);
    setMessage("");
  };
  return (
    <form
      className="flex flex-row items-center h-16 rounded-xl bg-white w-full px-4"
      onSubmit={handleSendMessage}
    >
      <div className="grow">
        <div className="flex">
          <input
            type="text"
            autoFocus
            name="message"
            id="message"
            className="w-full border rounded-xl text-gray-800 focus:outline-none focus:border-indigo-300 pl-4 h-10 bg-white"
            placeholder={placeholder}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <select
            className="w-2/5 ml-5 border rounded-xl text-gray-800 focus:outline-none focus:border-indigo-300 pl-4 h-10"
            name="select"
            id="selet"
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
          >
            <option value="">-- Seleccione --</option>
            {options.map((option) => (
              <option value={option.id} key={option.id}>
                {option.text}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="ml-4">
        <button className="btn-primary ">
          <span className="mr-2">Enviar</span>
          <i className="fa-regular fa-paper-plane"></i>
        </button>
      </div>
    </form>
  );
};
