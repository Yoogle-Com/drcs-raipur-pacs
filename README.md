# DRCS Raipur Office — PACS धान उपार्जन एवं स्टैक पोर्टल

कार्यालय उप पंजीयक, सहकारी संस्थाएं, जिला रायपुर (छ.ग.) के लिए तैयार किया गया वेब पोर्टल:
- **`index.html`**: PACS डेटा एंट्री फॉर्म (शाखा अनुसार समिति का कैस्केडिंग ड्रॉपडाउन, Google Sheet प्रपत्र के कॉलम 6–9, पूर्ण स्टैक × 2500 बोरी ऑटो-कैलकुलेशन, एवं निर्माणाधीन स्टैक विवरण)
- **`dashboard.html`**: AR Sir 360° मॉनिटरिंग डैशबोर्ड (शाखा वार कार्ड, समिति वार कार्ड, 360° फ़िल्टर, लाइव Google Sheet सिंक, एवं पूर्ण कॉलम Excel `.xlsx` एक्सपोर्ट)
- **`data.js`**: PDF से निकाली गई सभी 14 शाखाएँ एवं 149 समितियाँ (Google Sheet के रकबा एवं लक्ष्य के साथ)
- **`apps-script/Code.gs`**: Google Sheet कनेक्शन के लिए Apps Script कोड

---

## 1. Google Sheet को कैसे जोड़ें (2 मिनट का सेटअप)
1. अपनी Google Sheet खोलें:  
   `https://docs.google.com/spreadsheets/d/10xfCM41bDqI6SYI6ukmI9TFDQoiJ1vZB48L_qS8HjnQ/edit`
2. ऊपर मेनू में **Extensions → Apps Script** पर क्लिक करें।
3. वहाँ मौजूद कोड हटाकर इस प्रोजेक्ट की [`apps-script/Code.gs`](apps-script/Code.gs) फाइल का पूरा कोड पेस्ट करें और Save (Ctrl+S) करें।
4. ऊपर दाईं ओर **Deploy → New deployment** पर क्लिक करें:
   - **Select type**: `Web app`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
5. **Deploy** पर क्लिक करें, अनुमति (Authorize) दें, और मिलने वाला **Web App URL** कॉपी कर लें।
6. इस URL को [`config.js`](config.js) में `APPS_SCRIPT_URL: "यहाँ_पेस्ट_करें"` में डाल दें (या वेबसाइट खोलकर **⚙️ Google Sheet Connect** बटन से सीधे पेस्ट कर दें)।

> **नोट:** Google Sheet में `PACS_Live_Data` नाम से एक नया टैब अपने आप बन जाएगा जिसमें हर समिति की ताज़ा जानकारी एवं लाइव फॉर्मूला (`=K2*2500`) सेव होगा, तथा `PACS_History_Log` टैब में हर सबमिशन का रिकॉर्ड भी सुरक्षित रहेगा।

---

## 2. GitHub Pages पर लाइव लिंक कैसे बनाएं
1. GitHub पर एक नया Repository बनाएं (उदाहरण: `drcs-raipur-pacs`)।
2. इस फोल्डर की सभी फाइलें (`index.html`, `dashboard.html`, `styles.css`, `config.js`, `data.js`, `README.md`) उसमें अपलोड/Push करें।
3. Repository की **Settings → Pages** में जाएं → Branch: `main` (root) चुनें और **Save** करें।
4. कुछ ही सेकंड में आपका लाइव लिंक तैयार हो जाएगा:
   - **PACS फॉर्म लिंक:** `https://<आपका-यूज़रनेम>.github.io/drcs-raipur-pacs/`
   - **AR Sir Dashboard लिंक:** `https://<आपका-यूज़रनेम>.github.io/drcs-raipur-pacs/dashboard.html`
