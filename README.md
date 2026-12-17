# Projeto GTA

Página de seleção de personagens inspirada em GTA. Clique no retrato de **Lucia**, **Jason** ou **CJ** para trocar a imagem principal, o nome e a cor do texto.

## Como testar

1. Baixe o projeto em **Code → Download ZIP** e extraia a pasta.
2. Abra o arquivo `index.html` no navegador.
3. Clique nos retratos na parte inferior da página para alternar entre os personagens.

O projeto funciona sem instalar dependências. A fonte Bangers é carregada pelo Google Fonts quando há conexão com a internet.

## Como funciona

O HTML organiza os retratos e a área de destaque. O CSS define o cenário e a posição dos elementos. Ao clicar em um retrato, o JavaScript executa a função `escolherPersonagem` e atualiza a página sem recarregá-la.

## Como usar sua foto

Clique em 📸 e selecione **Escolher foto** para abrir uma imagem do aparelho. Para tirar uma selfie, clique em **Abrir câmera**, autorize o acesso e clique em **Tirar foto**. Se a câmera estiver indisponível, use a opção de escolher um arquivo. Para acessar a câmera em um site hospedado, use HTTPS ou execute o projeto em `localhost`.

A foto aparece com o nome **Você**. Ela é processada no navegador, sem upload ou transformação por IA. Trocar de personagem ou recarregar a página descarta a foto.

## Experimento com IA em laboratório

Em um teste de laboratório, usei a placa de vídeo do meu computador para emular a geração de uma imagem de personagem a partir de uma selfie. Fiz esse experimento separadamente, fora da página publicada.

No [código atual](scripts.js), a função `mostrarFoto` lê a imagem escolhida ou capturada pela câmera e chama `escolherPersonagem` para exibi-la. Os comentários no início do arquivo indicam onde a IA entraria no fluxo.

## Como integrar uma API externa

Uma forma de implementar a transformação seria manter a prévia local e oferecer uma ação separada, **Transformar em personagem**. A integração seguiria estas etapas:

1. A página explica qual serviço receberá a selfie e pede autorização antes de enviá-la. A permissão para usar a câmera vale apenas para a captura.
2. Com a autorização do usuário, o navegador envia a foto por HTTPS a um servidor do projeto. Esse servidor valida o formato e o tamanho da imagem e limita a quantidade de solicitações para controlar os custos.
3. O servidor envia a selfie e uma descrição do estilo desejado à API de edição de imagens. A chave de acesso fica em uma variável de ambiente no servidor, fora do JavaScript do navegador e do repositório.
4. O servidor devolve a imagem gerada à página, que pode usar `mostrarFoto` para exibi-la no lugar da selfie. Se o serviço falhar, a página mantém a prévia original e oferece uma nova tentativa.
