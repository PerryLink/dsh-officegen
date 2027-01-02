<div align="center">

# dsh-officegen

**DSH के लिए ज़ीरो-नेटवर्क, प्योर-JS Office दस्तावेज़ निर्माण प्लगइन: निर्धारित स्थानीय पाइपलाइन के साथ PPTX / DOCX / XLSX / PDF निर्माण, CJK ओवरफ़्लो प्री-चेक और वैकल्पिक स्थानीय प्रीव्यू**

> Digital Staff Hub (DSH) `0.3.x / 0.4.x` के लिए · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-office-author`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · **हिन्दी** · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## मुख्य विशेषताएँ

- **चार फ़ॉर्मेट में प्योर-JS स्थानीय निर्माण**: बिना किसी क्लाउड API के आइसोलेटेड स्थानीय आउटपुट डायरेक्टरी में सीधे PPTX, DOCX, XLSX और PDF फ़ाइलें बनाएँ।
- **थीम टोकन और चार्ट एम्बेडिंग**: एकसमान टाइपोग्राफ़ी और रंग टोकन लागू करें तथा `dsh-chartforge` द्वारा एक्सपोर्ट किए गए उच्च-रिज़ॉल्यूशन PNG चार्ट शामिल करें।
- **CJK कैरेक्टर-विड्थ और ओवरफ़्लो प्री-चेक**: `office_validate_layout` से फ़ाइल लिखने से पहले टेक्स्ट-बॉक्स ओवरफ़्लो की जांच करें।
- **वैकल्पिक स्थानीय विज़ुअल प्रीव्यू**: `office_render_preview` के माध्यम से स्थानीय Typst या LibreOffice से लेआउट प्रीव्यू रेंडर करें।

## त्वरित शुरुआत

अपने DSH प्रोफ़ाइल में प्लगइन इंस्टॉल करें:

```bash
dsh plugin --profile <name> add dsh-officegen
```

DSH सत्र में पहले `office_validate_layout` से लेआउट सत्यापित करें और फिर `office_create_pptx`, `office_create_docx`, `office_create_xlsx` या `office_create_pdf` चलाएँ।

## टूल सूची

| टूल | सीमा | विवरण |
| :--- | :--- | :--- |
| `office_create_pptx` | स्थानीय आइसोलेटेड लेखन | थीम टोकन और चार्ट एम्बेडिंग के साथ प्योर-JS PPTX निर्माण |
| `office_create_docx` | स्थानीय आइसोलेटेड लेखन | औपचारिक DOCX दस्तावेज़ का प्योर-JS निर्माण |
| `office_create_xlsx` | स्थानीय आइसोलेटेड लेखन | संरचित XLSX स्प्रेडशीट का प्योर-JS निर्माण |
| `office_create_pdf` | स्थानीय आइसोलेटेड लेखन | निर्धारित औपचारिक PDF दस्तावेज़ का प्योर-JS निर्माण |
| `office_validate_layout` | स्थानीय रीड-ओनली | CJK वर्ण चौड़ाई अनुमान और टेक्स्ट-बॉक्स ओवरफ़्लो प्री-चेक |
| `office_render_preview` | वैकल्पिक स्थानीय CLI | स्थानीय Typst या LibreOffice से विज़ुअल प्रीव्यू रेंडरिंग |

## कॉन्फ़िगरेशन

| कुंजी | प्रकार | डिफ़ॉल्ट | विवरण |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | `dsh-officegen` प्लगइन टूल्स को सक्षम या अक्षम करता है |
| `strictCjkOverflowCheck` | `boolean` | `true` | सख्त CJK वर्ण-चौड़ाई अनुमान और ओवरफ़्लो प्री-चेक लागू करता है |
| `maxSummaryBytes` | `number` | `8192` | एजेंट को लौटाए जाने वाले संरचित सारांश की अधिकतम बाइट सीमा |

## सुरक्षा और आइसोलेशन

- **घोषित `network:none`**: मुख्य निर्माण और सत्यापन पूरी तरह ऑफ़लाइन चलते हैं और कोई बाहरी नेटवर्क अनुरोध नहीं भेजते।
- **आइसोलेटेड आउटपुट सीमा**: सभी फ़ाइलें केवल स्थानीय आइसोलेटेड आउटपुट डायरेक्टरी में लिखी जाती हैं।
- **सीमित सारांश आउटपुट**: `maxSummaryBytes` एजेंट कॉन्टेक्स्ट विंडो को सुरक्षित रखता है।

## दस्तावेज़ और लाइसेंस

- मार्केट विवरण: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- स्क्रीनशॉट स्टोरीबोर्ड: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- लाइसेंस: [LICENSE](LICENSE)
