Pasos para crear una asistente virtual, ya no funciona con gpts si no que con responses API

1. [Crear el agente](https://platform.openai.com/agents/new)

2. Crea un vector store y sube el PDF
- En el menú izquierdo, haz clic en Storage.
- Busca la sección Vector stores y selecciona crear uno nuevo.
- Ponle un nombre fácil de reconocer, por ejemplo Terminos-Sam.
- Dentro del vector store, elige Add files o Upload files y selecciona el PDF.
- Espera a que el archivo termine de procesarse. Debe aparecer como completed o listo para usarse.
    El vector store es el almacén que prepara e indexa los archivos para que File search pueda encontrar información en ellos. Guía oficial de Retrieval

3. Conecta el vector store al agente
- Vuelve a Agents y abre el agente que creaste.
- En la configuración, baja hasta Hosted tools.
- Agrega o activa File search.
- Selecciona el vector store Terminos-Sam que acabas de crear. Si pide el identificador, cópialo desde la página del vector store; suele comenzar por vs_.
- Guarda los cambios del agente.
    En tu captura se ve web_search en la configuración. Si quieres que Sam responda solo según el PDF, desactiva web_search y deja activo file_search.