import type { OrthographyCheckResponse } from "../../../modules/orthography/types";

interface Props {
  info: OrthographyCheckResponse;
}

export const GPTOrthographyMessage = ({ info }: Props) => {
  console.log(info)
  return (
    <div className="col-start-1 col-end-9 p-3 rounded-lg">
      <div className="flex flex-row items-start">
        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-600 shrink-0">
          Gpt
        </div>
        <div className="relative ml-3 text-sm bg-black bg-opacity-25 pt-3 pb-2 px-4 shadow rounded-xl">
          <h3 className="text-3xl">Puntaje: {info.userScore}%</h3>
          <p>
            {info.message}
          </p>
          {
            (info.errors.length === 0)
              ?
              <p>No se encontraron errores</p>
              :
              <>
                <h3 className="text-2xl">Errores encontrados</h3>
                <ul>
                  {info.errors.map((error, i) => (
                    <li key={i}>
                      {error}
                    </li>
                  ))}
                </ul>
              </>
          }
        </div>
      </div>
    </div>
  );
};
