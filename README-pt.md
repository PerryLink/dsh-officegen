<div align="center">

# dsh-officegen

**Plugin de autoria Office em JS puro e sem rede para DSH: geração local determinística de PPTX / DOCX / XLSX / PDF com pré-verificação de estouro CJK e pré-visualização local opcional**

> Compatível com Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-office-author`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · **Português** · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## Principais recursos

- **Autoria local em JS puro para quatro formatos**: Gere apresentações PPTX, documentos DOCX formais, planilhas XLSX e PDFs determinísticos em um diretório local isolado, sem APIs em nuvem.
- **Tokens de tema e incorporação de gráficos**: Aplique tokens consistentes de estilo e incorpore gráficos PNG de alta resolução exportados pelo `dsh-chartforge`.
- **Pré-verificação de largura CJK e estouro**: Use `office_validate_layout` antes de gravar arquivos para detectar estouro de caixas de texto.
- **Pré-visualização visual local opcional**: Integre Typst ou LibreOffice locais via `office_render_preview` para revisar o layout antes da entrega.

## Início rápido

Instale o plugin no seu perfil DSH:

```bash
dsh plugin --profile <name> add dsh-officegen
```

Em uma sessão do DSH, valide o conteúdo com `office_validate_layout` e chame `office_create_pptx`, `office_create_docx`, `office_create_xlsx` ou `office_create_pdf`.

## Lista de ferramentas

| Ferramenta | Limite | Descrição |
| :--- | :--- | :--- |
| `office_create_pptx` | Escrita local isolada | Gera apresentações PPTX em JS puro com tokens de tema e gráficos |
| `office_create_docx` | Escrita local isolada | Gera documentos DOCX formais em JS puro |
| `office_create_xlsx` | Escrita local isolada | Gera planilhas XLSX estruturadas em JS puro |
| `office_create_pdf` | Escrita local isolada | Gera documentos PDF formais determinísticos em JS puro |
| `office_validate_layout` | Somente leitura local | Estima larguras de caracteres CJK e verifica estouro de texto |
| `office_render_preview` | CLI local opcional | Aciona Typst ou LibreOffice locais para pré-visualização visual |

## Configuração

| Chave | Tipo | Padrão | Descrição |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | Ativa ou desativa as ferramentas do plugin `dsh-officegen` |
| `strictCjkOverflowCheck` | `boolean` | `true` | Aplica estimativa rigorosa de largura CJK e checagem de estouro |
| `maxSummaryBytes` | `number` | `8192` | Tamanho máximo em bytes do resumo estruturado retornado ao agente |

## Segurança e isolamento

- **Declarado `network:none`**: A geração e a validação ocorrem totalmente offline, sem chamadas externas de rede.
- **Diretório de saída isolado**: Todos os arquivos ficam restritos ao diretório local isolado para evitar gravações indevidas.
- **Saída limitada**: `maxSummaryBytes` protege a janela de contexto do agente.

## Documentação e licença

- Textos de mercado: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Roteiro de capturas: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licença: [LICENSE](LICENSE)
