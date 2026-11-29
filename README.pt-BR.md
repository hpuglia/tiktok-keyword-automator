# TikTok Filter Glass

Automação de cadastro em massa de palavras-chave no TikTok, com interface vitrificada inspirada no iOS.

[English](README.md)

## Instalação

1. Instale o Tampermonkey no navegador.
2. Abra o [userscript](https://raw.githubusercontent.com/hpuglia/tiktok-keyword-automator/main/tiktok-filter-glass.user.js) e confirme a instalação.
3. Acesse [a página de filtros](https://www.tiktok.com/setting/keyword-filtering).
4. Cole as palavras separadas por espaços, vírgulas ou ponto e vírgula.
5. Clique em Iniciar cadastro.

## Recursos

- Cadastro individual automático e seleção de todos os feeds.
- Detecção de rejeições explícitas antes e depois de salvar.
- Histórico local de rejeições, fila persistente e detecção de duplicatas.
- Painel arrastável e minimizável, posição persistente e barra de progresso.
- Intervalo configurável e botão de interrupção.
- Pausa após três rejeições consecutivas ou erro inesperado.
- Atualizações pelo GitHub.

## Limitações

Espaços separam expressões em palavras individuais. Isso pode ocultar conteúdos desejados. A automação depende da interface do TikTok e dos textos de confirmação em português (Brasil), com suporte experimental aos textos equivalentes em inglês. Recarregamentos completos exigem reinício manual. A lista de rejeições não representa uma lista oficial de palavras proibidas. A versão publicada ainda necessita de teste integral no navegador.

O script usa a interface do site e não envia dados a servidores externos próprios. A fila e o histórico permanecem no armazenamento local do navegador. Projeto independente, sem vínculo com o TikTok.

## Licença

[MIT](LICENSE).
