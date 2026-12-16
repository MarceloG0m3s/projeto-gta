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
