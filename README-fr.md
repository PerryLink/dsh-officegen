<div align="center">

# dsh-officegen

**Plugin de création Office en JS pur et sans réseau pour DSH : génération locale déterministe de PPTX / DOCX / XLSX / PDF avec pré-contrôle de débordement CJK et aperçu local optionnel**

> Conçu pour Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-office-author`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · **Français** · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## Fonctionnalités principales

- **Génération locale en JS pur sur quatre formats** : Créez des présentations PPTX, documents DOCX formels, classeurs XLSX et PDF déterministes dans un répertoire local isolé sans API cloud.
- **Jetons de thème et intégration de graphiques** : Appliquez des jetons visuels cohérents et intégrez les graphiques PNG haute résolution exportés par `dsh-chartforge`.
- **Pré-contrôle de largeur CJK et débordement** : Exécutez `office_validate_layout` avant l'écriture pour détecter les débordements de zones de texte.
- **Aperçu visuel local optionnel** : Utilisez `office_render_preview` avec Typst ou LibreOffice en local pour inspecter le rendu.

## Démarrage rapide

Installez le plugin dans votre profil DSH :

```bash
dsh plugin --profile <name> add dsh-officegen
```

Dans une session DSH, validez la mise en page avec `office_validate_layout`, puis appelez `office_create_pptx`, `office_create_docx`, `office_create_xlsx` ou `office_create_pdf`.

## Liste des outils

| Outil | Périmètre | Description |
| :--- | :--- | :--- |
| `office_create_pptx` | Écriture locale isolée | Génère des présentations PPTX en JS pur avec thèmes et graphiques |
| `office_create_docx` | Écriture locale isolée | Génère des documents DOCX formels en JS pur |
| `office_create_xlsx` | Écriture locale isolée | Génère des feuilles de calcul XLSX structurées en JS pur |
| `office_create_pdf` | Écriture locale isolée | Génère des documents PDF formels déterministes en JS pur |
| `office_validate_layout` | Lecture seule locale | Estime la largeur des caractères CJK et prévient les débordements |
| `office_render_preview` | CLI local optionnel | Relie Typst ou LibreOffice local pour générer un aperçu visuel |

## Configuration

| Clé | Type | Défaut | Description |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | Active ou désactive les outils du plugin `dsh-officegen` |
| `strictCjkOverflowCheck` | `boolean` | `true` | Impose l'estimation stricte de largeur CJK et le contrôle de débordement |
| `maxSummaryBytes` | `number` | `8192` | Taille maximale en octets du résumé structuré retourné à l'agent |

## Sécurité et isolation

- **Déclaré `network:none`** : La génération et la validation fonctionnent entièrement hors ligne, sans aucun appel réseau externe.
- **Répertoire de sortie isolé** : Tous les fichiers écrits restent confinés dans le répertoire de sortie local isolé.
- **Résumé borné** : `maxSummaryBytes` protège la fenêtre de contexte de l'agent.

## Documentation et licence

- Textes de marché : [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Scénario de captures : [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licence : [LICENSE](LICENSE)
