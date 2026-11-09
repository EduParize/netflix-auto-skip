# Netflix Auto Skip

Extensão para navegadores baseados em Chromium (Chrome, Edge, Brave, Opera / Opera GX) que clica automaticamente nos botões da Netflix:

- **Pular abertura**
- **Pular recapitulação**
- **Próximo episódio**
- **Continuar** no aviso "Você ainda está assistindo?"

Ela só clica em botões que a própria Netflix exibe. Não mexe na conta, não baixa conteúdo, não altera nada.

## Instalação

1. Baixe ou clone este repositório.
2. Abra a página de extensões:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
   - Opera / Opera GX: `opera://extensions`
3. Ative o **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação** (*Load unpacked*) e selecione a pasta do projeto.
5. Recarregue a aba da Netflix.

## Configuração

No topo do `content.js`, troque `true`/`false` para ligar ou desligar cada função:

```js
const CONFIG = {
  pularAbertura: true,
  pularRecap: true,
  proximoEpisodio: true,
  continuarAssistindo: true,
};
```

Depois de editar, clique em recarregar na extensão na página de extensões.
