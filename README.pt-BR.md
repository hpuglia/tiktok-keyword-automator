<div align="center">

# TikTok Filter Glass

**Menos ruído no feed. Mais controle sobre o que você vê.**

Automação de palavras-chave em massa para TikTok Web, com interface inspirada no vidro do iOS.

![Version](https://img.shields.io/badge/version-1.0.1-0A84FF?style=flat-square)
[![MIT License](https://img.shields.io/badge/license-MIT-34C759?style=flat-square)](LICENSE)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Tampermonkey](https://img.shields.io/badge/Tampermonkey-userscript-333333?style=flat-square&logo=tampermonkey)

[![Instalar userscript](https://img.shields.io/badge/INSTALAR-USERSCRIPT-0A84FF?style=for-the-badge)](https://raw.githubusercontent.com/hpuglia/tiktok-keyword-automator/main/tiktok-filter-glass.user.js)

[English](README.md) · [Português (Brasil)](README.pt-BR.md) · [Changelog](CHANGELOG.md) · [Issues](https://github.com/hpuglia/tiktok-keyword-automator/issues)

</div>

---

## Por que este projeto existe?

O filtro de palavras-chave do TikTok permite personalizar recomendações, mas cadastrar listas extensas manualmente exige abrir o formulário, digitar cada palavra, selecionar os feeds e salvar repetidamente.

**O TikTok Filter Glass automatiza esse trabalho repetitivo** pelos controles existentes no próprio site. Cole a lista, inicie a fila e acompanhe o progresso. O TikTok continua responsável por aceitar ou rejeitar cada palavra.

## Recursos

| Recurso | Funcionamento |
| :--- | :--- |
| Cadastro em massa | Processa palavras individuais separadas por espaços, vírgulas, ponto e vírgula ou quebras de linha. |
| Todos os feeds | Seleciona todas as opções disponíveis antes de salvar. |
| Tratamento de rejeições | Detecta mensagens conhecidas antes e depois de salvar, registra a palavra e avança. |
| Duplicatas | Elimina repetições da entrada e consulta a lista visível de palavras cadastradas. |
| Persistência local | Preserva a fila pendente, o histórico de rejeições e a posição do painel. |
| Interface Glass | Painel translúcido, arrastável e minimizável, isolado com Shadow DOM. |
| Progresso e diagnóstico | Contadores de cadastro, rejeição e duplicatas, além de logs. |
| Controle de execução | Intervalo de 2 a 30 segundos, botão Parar e pausa automática em erros inesperados ou rejeições consecutivas. |
| Atualizações | Endereços de atualização e download apontam para este repositório. |

## Instalação rápida

**Requisitos:** navegador de computador com Tampermonkey instalado e ativado, e uma conta conectada ao TikTok.

1. Instale o [Tampermonkey](https://www.tampermonkey.net/).
2. [Instale o TikTok Filter Glass](https://raw.githubusercontent.com/hpuglia/tiktok-keyword-automator/main/tiktok-filter-glass.user.js) e confirme na extensão.
3. Abra diretamente a [página de filtros do TikTok](https://www.tiktok.com/setting/keyword-filtering).
4. Cole as palavras no painel flutuante e configure o intervalo.
5. Clique em **Iniciar cadastro**.

Se você instalou uma versão de desenvolvimento anterior, desative-a para evitar painéis sobrepostos.

### Exemplo de entrada

```text
fofoca, treta, exposed, tigrinho, cassino, apostas
pegadinha, ostentação
```

> **Atenção:** espaços são separadores, não parte de uma expressão. Por exemplo, `reality show` é processado como duas palavras independentes. Termos abrangentes podem ocultar conteúdos úteis. Revise a lista antes de iniciar.

### Controles do painel

| Controle | Função |
| :--- | :--- |
| Iniciar cadastro | Iniciar ou retomar a fila pendente |
| Parar | Interromper a execução |
| Intervalo | Tempo entre palavras; padrão de 3 segundos |
| Cadastradas / Rejeitadas / Duplicadas | Contadores da sessão |
| Histórico de rejeições | Consultar, copiar ou limpar o histórico local |
| − / + | Minimizar ou expandir o painel |

Arraste o cabeçalho para mover o painel.

## Como funciona

```mermaid
flowchart TD
    A[Ler próxima palavra] --> B{Já cadastrada?}
    B -->|Sim| H[Avançar fila]
    B -->|Não| C[Abrir formulário e digitar]
    C --> D[Validar e selecionar todos os feeds]
    D --> E[Salvar pela interface do TikTok]
    C -->|Rejeição explícita| G[Registrar rejeição]
    D -->|Rejeição explícita| G
    E -->|Rejeição explícita| G
    E -->|Confirmada na lista| H
    G --> I{Três rejeições consecutivas?}
    I -->|Sim| J[Pausar se houver pendências]
    I -->|Não| H
    H --> K{Mais palavras?}
    K -->|Sim| A
    K -->|Não| L[Finalizar]
```

Erros inesperados pausam a fila em vez de considerar uma operação não confirmada como concluída. Uma rejeição explícita não comprova que a palavra seja proibida.

## Solução de problemas

| Problema | O que fazer |
| :--- | :--- |
| Painel não aparece | Abra diretamente a URL dos filtros, atualize a página e confira se o script está ativado. |
| Palavra rejeitada | Consulte o histórico; rejeições explícitas são ignoradas pela fila. |
| Três rejeições consecutivas | Pause e confira manualmente o TikTok antes de retomar. |
| Tempo excedido ou palavra não reconhecida | Consulte os logs, confira o formulário e reinicie a fila pendente. |
| Recarregamento completo | Inicie novamente; as palavras pendentes são preservadas localmente. |
| Atualização não chega | Procure atualizações no Tampermonkey ou reinstale pelo link do script. |

## Compatibilidade e privacidade

- Desenvolvido para TikTok Web em português do Brasil; reconhecimento dos controles em inglês é experimental. O painel está em português.
- JavaScript nativo, seletores DOM e armazenamento local; sem backend próprio, credenciais de API ou telemetria do projeto.
- Executa somente na página de filtros e na rota add-edit. Alterações na interface ou limites da plataforma podem interromper a execução.
- A versão pública ainda não passou por testes completos de ponta a ponta no navegador. Não garante que todo conteúdo filtrado deixará de aparecer.
- Respeite as regras aplicáveis e os limites do TikTok.

## Contribuições

Relate problemas e sugira melhorias nas [Issues do GitHub](https://github.com/hpuglia/tiktok-keyword-automator/issues). Informe navegador, versão do script, idioma do TikTok, etapa da falha e logs sem dados pessoais. Não inclua identificadores de conta, cookies ou tokens.

## Licença

[MIT](LICENSE). Projeto independente, não oficial, sem vínculo ou endosso do TikTok, Apple ou Tampermonkey.

## Privacy Shield opcional (v1.1.1, experimental)

Um complemento de proteção de rede e redução de distrações, está disponível em [privacy-shield/](privacy-shield/README.md). Inclui uma extensão Chromium Manifest V3 com regras restritas ao TikTok e uma [lista de filtros](https://raw.githubusercontent.com/hpuglia/tiktok-keyword-automator/main/privacy-shield/filters.txt) para bloqueadores compatíveis. Para cobertura mais ampla de rastreadores e publicidade, prefira as listas mantidas EasyList/EasyPrivacy no uBlock Origin ou uBlock Origin Lite. O userscript continua na versão 1.0.1, sem ampliação automática de permissões nem instalação do complemento. Consulte a documentação para instalar e testar.

A versão 1.1.1 também oculta curtidas, comentários, favoritos e seus contadores por CSS estático, mantendo o compartilhamento. O userscript e as regras de rede permanecem inalterados.
