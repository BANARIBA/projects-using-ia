interface Props {
  text: string;
  imageUrl: string;
  alt: string;
  onImageSelected?: (imageUrl: string) => void; 
}

export const GPTMessageImage = ({ imageUrl, alt, onImageSelected }: Props) => {
  return (
    <div className="col-start-1 col-end-9 min-w-0 p-3 rounded-lg">
      <div className="flex min-w-0 flex-row items-start">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-600">
          Gpt
        </div>

        <div className="relative ml-3 min-w-0 max-w-full rounded-xl bg-black bg-opacity-25 px-4 pt-3 pb-2 text-sm shadow wrap-anywhere">
          <img src={imageUrl} alt={alt} className="rounded-xl w-96 h-96 object-cover" onClick={() => onImageSelected && onImageSelected(imageUrl)}/>
        </div>
      </div>
    </div>
  );
}; 