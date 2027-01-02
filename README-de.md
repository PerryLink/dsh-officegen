<div align="center">

# dsh-officegen

**Netzwerkfreies Pure-JS-Office-Plugin für DSH: deterministische lokale Erstellung von PPTX / DOCX / XLSX / PDF mit CJK-Überlaufprüfung und optionaler lokaler Vorschau**

> Entwickelt für Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-office-author`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · **Deutsch** · [Русский](README-ru.md)

</div>

## Hauptfunktionen

- **Lokale Pure-JS-Erstellung in vier Formaten**: Erzeugt strukturierte PPTX-Präsentationen, formale DOCX-Dokumente, XLSX-Tabellen und deterministische PDFs direkt in einem isolierten lokalen Ausgabeverzeichnis ohne Cloud-APIs.
- **Theme-Tokens & Diagramm-Einbettung**: Wendet konsistente Design-Tokens an und bettet hochauflösende PNG-Diagramme aus `dsh-chartforge` ein.
- **CJK-Zeichenbreiten- & Überlaufprüfung**: Prüft mit `office_validate_layout` vor dem Schreiben, ob Textfelder durch CJK-Zeichen überlaufen.
- **Optionale lokale Vorschau**: Bindet lokales Typst oder LibreOffice über `office_render_preview` für visuelle Layout-Prüfungen ein.

## Schnellstart

Installiere das Plugin in deinem DSH-Profil:

```bash
dsh plugin --profile <name> add dsh-officegen
```

Prüfe Layouts in einer DSH-Sitzung zuerst mit `office_validate_layout` und rufe anschließend `office_create_pptx`, `office_create_docx`, `office_create_xlsx` oder `office_create_pdf` auf.

## Tool-Übersicht

| Tool | Grenze | Beschreibung |
| :--- | :--- | :--- |
| `office_create_pptx` | Isoliertes lokales Schreiben | Erstellt Pure-JS-PPTX-Decks mit Theme-Tokens und Diagrammen |
| `office_create_docx` | Isoliertes lokales Schreiben | Erstellt formale Pure-JS-DOCX-Dokumente |
| `office_create_xlsx` | Isoliertes lokales Schreiben | Erstellt strukturierte Pure-JS-XLSX-Tabellen |
| `office_create_pdf` | Isoliertes lokales Schreiben | Erstellt deterministische formale Pure-JS-PDF-Dokumente |
| `office_validate_layout` | Lokales Nur-Lesen | Schätzt CJK-Zeichenbreiten und prüft auf Textfeld-Überlauf |
| `office_render_preview` | Optionale lokale CLI | Nutzt lokales Typst oder LibreOffice für visuelle Vorschauen |

## Konfiguration

| Schlüssel | Typ | Standard | Beschreibung |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | Aktiviert oder deaktiviert die `dsh-officegen`-Plugin-Tools |
| `strictCjkOverflowCheck` | `boolean` | `true` | Erzwingt strikte CJK-Breitenschätzung und Überlaufprüfung |
| `maxSummaryBytes` | `number` | `8192` | Maximale Byte-Größe strukturierter Zusammenfassungen für den Agenten |

## Sicherheit & Isolation

- **Deklariert als `network:none`**: Erstellung und Prüfung laufen vollständig offline ohne externe Netzwerkanfragen.
- **Isoliertes Ausgabeverzeichnis**: Alle generierten Dateien bleiben strikt im lokalen isolierten Ausgabepfad.
- **Begrenzte Ausgabe**: `maxSummaryBytes` schützt das Kontextfenster des Agenten.

## Dokumentation & Lizenz

- Markttexte: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Screenshot-Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Lizenz: [LICENSE](LICENSE)
