
import Markdown from "react-markdown";

interface Props {
  text: string;
}

export const GPTMessage = ({ text }: Props) => {
  return (
    <div className="col-start-1 col-end-9 min-w-0 p-3 rounded-lg">
      <div className="flex min-w-0 flex-row items-start">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-600">
          Gpt
        </div>

        <div className="relative ml-3 min-w-0 max-w-full flex-1 rounded-xl bg-black bg-opacity-25 px-4 pt-3 pb-2 text-sm shadow wrap-anywhere">
          <Markdown
            components={{
              pre: ({ ...props }) => (
                <pre
                  {...props}
                  className="max-w-full whitespace-pre-wrap wrap-break-word"
                />
              ),
            }}
          >
            {text}
          </Markdown>
        </div>
      </div>
    </div>
  );
}; 