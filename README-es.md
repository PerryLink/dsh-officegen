<div align="center">

# dsh-officegen

**Complemento de creación Office en JS puro y sin red para DSH: generación local determinista de PPTX / DOCX / XLSX / PDF con comprobación previa de desbordamiento CJK y vista previa local opcional**

> Compatible con Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-office-author`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · **Español** · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## Características principales

- **Autoría local en JS puro para cuatro formatos**: Genera presentaciones PPTX, documentos DOCX formales, hojas XLSX y archivos PDF deterministas en un directorio local aislado sin API en la nube.
- **Tokens de tema e inserción de gráficos**: Aplica tokens consistentes de diseño e inserta gráficos PNG de alta resolución exportados por `dsh-chartforge`.
- **Comprobación previa de ancho CJK y desbordamiento**: Usa `office_validate_layout` antes de escribir archivos para detectar desbordamientos en cuadros de texto.
- **Vista previa visual local opcional**: Conecta Typst o LibreOffice locales mediante `office_render_preview` para revisar la maquetación.

## Inicio rápido

Instala el complemento en tu perfil de DSH:

```bash
dsh plugin --profile <name> add dsh-officegen
```

En una sesión de DSH, valida primero el diseño con `office_validate_layout` y luego ejecuta `office_create_pptx`, `office_create_docx`, `office_create_xlsx` o `office_create_pdf`.

## Lista de herramientas

| Herramienta | Límite | Descripción |
| :--- | :--- | :--- |
| `office_create_pptx` | Escritura local aislada | Genera presentaciones PPTX en JS puro con tokens de tema y gráficos |
| `office_create_docx` | Escritura local aislada | Genera documentos DOCX formales en JS puro |
| `office_create_xlsx` | Escritura local aislada | Genera hojas de cálculo XLSX estructuradas en JS puro |
| `office_create_pdf` | Escritura local aislada | Genera documentos PDF formales deterministas en JS puro |
| `office_validate_layout` | Solo lectura local | Estima anchos de caracteres CJK y detecta desbordamientos |
| `office_render_preview` | CLI local opcional | Usa Typst o LibreOffice local para renderizar vistas previas |

## Configuración

| Clave | Tipo | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | Activa o desactiva las herramientas del complemento `dsh-officegen` |
| `strictCjkOverflowCheck` | `boolean` | `true` | Aplica estimación estricta de ancho CJK y control de desbordamiento |
| `maxSummaryBytes` | `number` | `8192` | Límite máximo en bytes del resumen estructurado devuelto al agente |

## Seguridad y aislamiento

- **Declarado `network:none`**: La generación y validación se ejecutan totalmente sin conexión, sin llamadas de red externas.
- **Directorio de salida aislado**: Todos los archivos generados permanecen confinados al directorio local aislado.
- **Salida acotada**: `maxSummaryBytes` evita saturar la ventana de contexto del agente.

## Documentación y licencia

- Textos de mercado: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Guion de capturas: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licencia: [LICENSE](LICENSE)
