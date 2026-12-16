# Projeto GTA

Página de seleção de personagens inspirada em GTA. Clique no retrato de **Lucia**, **Jason** ou **CJ** para trocar a imagem principal, o nome e a cor do texto.

## Como testar

1. Baixe o projeto em **Code → Download ZIP** e extraia a pasta.
2. Abra o arquivo `index.html` no navegador.
3. Clique nos retratos na parte inferior da página para alternar entre os personagens.

O projeto funciona sem instalar dependências. A fonte Bangers é carregada pelo Google Fonts quando há conexão com a internet.

## Como funciona

O HTML organiza os retratos e a área de destaque. O CSS define o cenário e a posição dos elementos. Ao clicar em um retrato, o JavaScript executa a função `escolherPersonagem` e atualiza a página sem recarregá-la.

O botão de câmera faz parte do layout. A função de selfie ainda não foi implementada.
