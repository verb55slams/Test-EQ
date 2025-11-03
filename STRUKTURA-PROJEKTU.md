# 📁 Struktura Projektu - Co gdzie znajdziesz

## 🗂 Katalogi i pliki

```
eq-test-app/
│
├── 📄 START-TUTAJ.md          ⭐ ZACZNIJ TUTAJ - Przewodnik krok po kroku
├── 📄 README.md               Dokumentacja + strategia biznesowa
├── 📄 MONETIZACJA.md          Gotowe rozwiązania do zarabiania
├── 📄 STRUKTURA-PROJEKTU.md   Ten plik - mapa projektu
│
├── 📦 package.json            Zależności i skrypty npm
├── ⚙️ vite.config.js          Konfiguracja Vite (build tool)
├── ⚙️ tailwind.config.js      Konfiguracja Tailwind CSS
├── ⚙️ postcss.config.js       Konfiguracja PostCSS
├── 🚫 .gitignore              Pliki ignorowane przez Git
│
├── 📄 index.html              Główny HTML - punkt wejścia
│
├── 📂 src/                    Kod źródłowy aplikacji
│   ├── main.jsx               Bootstrap aplikacji React
│   ├── eq-test.jsx            ⭐ GŁÓWNY KOMPONENT - cała logika testu
│   └── index.css              Style globalne + Tailwind
│
├── 📂 api/                    Backend functions (Vercel Serverless)
│   └── subscribe.js           Endpoint do Mailchimp (stwórz gdy dodajesz email)
│
└── 📂 dist/                   Build produkcyjny (generowany przez npm run build)
    └── ...                    Pliki gotowe do wdrożenia
```

---

## 📄 Szczegółowy opis plików

### 🎯 Pliki do przeczytania (w kolejności)

#### 1. `START-TUTAJ.md` ⭐⭐⭐
**Zacznij tutaj!** Krok po kroku jak:
- Zainstalować i uruchomić lokalnie
- Wdrożyć na Vercel/Netlify
- Dodać Google Analytics
- Zbierać emaile
- Dostać pierwszych użytkowników

#### 2. `README.md`
**Strategia biznesowa** dla solo foundera:
- Jak walidować pomysł
- 3 fazy monetyzacji (0 zł → 10000 zł/m)
- Growth hacki
- Metryki do śledzenia

#### 3. `MONETIZACJA.md`
**Gotowy kod** do wklejenia:
- Email capture (Mailchimp)
- Płatności (Stripe/Gumroad)
- Premium offers
- Exit intent popups
- A/B testing

---

### 💻 Pliki kodu - Hierarchia ważności

#### `src/eq-test.jsx` ⭐⭐⭐ NAJWAŻNIEJSZY
**To tutaj dzieje się WSZYSTKO:**
- **Linie 1-420:** Dane testu (20 pytań + punktacja)
- **Linie 421-550:** Informacje o kategoriach EQ
- **Linie 551-700:** Ekran wprowadzający (Intro)
- **Linie 701-850:** Ekran testu (Questions)
- **Linie 851-1100:** Ekran wyników (Results)

**Co możesz zmieniać:**
- ✅ Kolory (np. `from-purple-500` → `from-blue-500`)
- ✅ Teksty (nagłówki, opisy)
- ✅ Dodać nowe sekcje (np. Premium offer)
- ✅ Zmienić animacje

**Czego NIE zmieniaj (chyba że wiesz co robisz):**
- ❌ Logika punktacji (`calculateResults()`)
- ❌ Stan aplikacji (`useState`, `useEffect`)
- ❌ Struktura danych pytań

#### `src/main.jsx`
**Bootstrap aplikacji** - renderuje `EQTest` komponent
- Zwykle nie trzeba tu nic zmieniać

#### `src/index.css`
**Style globalne:**
- Tailwind directives
- Custom animacje (`@keyframes fadeIn`)
- Fonty

**Co możesz zmieniać:**
- ✅ Dodać nowe animacje
- ✅ Zmienić fonty

#### `index.html`
**Główny HTML:**
- Meta tags (SEO)
- Title strony
- Tracking codes (GA, FB Pixel)

**Co dodać tutaj:**
- ✅ Google Analytics
- ✅ Facebook Pixel
- ✅ Meta tags dla social sharing

---

### ⚙️ Pliki konfiguracyjne

#### `package.json`
**Zależności projektu:**
- React, Vite, Tailwind
- Skrypty: `dev`, `build`, `preview`

**Kiedy edytować:**
- Gdy dodajesz nową bibliotekę: `npm install nazwa-pakietu`
- Automatycznie się aktualizuje

#### `vite.config.js`
**Konfiguracja Vite:**
- Plugin React
- Port serwera (domyślnie 5173)

**Kiedy edytować:**
- Zmiana portu: `server: { port: 3000 }`
- Dodanie proxy dla API

#### `tailwind.config.js`
**Konfiguracja Tailwind:**
- Kolory (extend.colors)
- Animacje (extend.animation)
- Breakpointy

**Kiedy edytować:**
- Dodanie custom kolorów
- Zmiana breakpointów responsive

#### `postcss.config.js`
**Konfiguracja PostCSS:**
- Tailwind + Autoprefixer
- Zwykle nie trzeba zmieniać

---

### 🗂 Foldery

#### `src/`
**Kod źródłowy:**
- Wszystkie komponenty React
- Style
- Assets (obrazy, ikony)

**Struktura do rozbudowy:**
```
src/
├── components/          (komponenty reużywalne)
│   ├── EmailCapture.jsx
│   ├── PremiumOffer.jsx
│   └── ExitIntent.jsx
├── pages/              (ekrany)
│   ├── Intro.jsx
│   ├── Test.jsx
│   └── Results.jsx
└── utils/              (funkcje pomocnicze)
    └── analytics.js
```

#### `api/`
**Serverless functions (Vercel):**
- `subscribe.js` - integracja z Mailchimp
- `payment.js` - obsługa płatności (opcjonalnie)

**Struktura pliku API:**
```javascript
// api/nazwa-funkcji.js
export default async function handler(req, res) {
  // logika
  res.status(200).json({ success: true });
}
```

#### `dist/`
**Build produkcyjny:**
- Generowany przez `npm run build`
- Zoptymalizowane pliki do wdrożenia
- NIE commituj do Git (jest w .gitignore)

---

## 🎨 Customizacja - Co i jak zmieniać

### Zmiana kolorów

**Główna paleta (w `eq-test.jsx`):**
```jsx
// Znajdź i zamień:
from-purple-500 to-pink-500    → Twoje kolory gradientu
bg-purple-50                   → Tła
text-purple-700                → Teksty
border-purple-500              → Obramowania
```

**Dodaj własne kolory (w `tailwind.config.js`):**
```javascript
theme: {
  extend: {
    colors: {
      'brand-primary': '#6366f1',
      'brand-secondary': '#ec4899'
    }
  }
}
```

### Zmiana tekstów

**Gdzie znajdziesz teksty:**
- Intro screen: `eq-test.jsx` linie ~550-700
- Pytania: `questions` array (linia ~10)
- Opisy kategorii: `categoryInfo` (linia ~250)
- Wyniki: Results screen (linia ~850+)

### Dodanie nowych pytań

**W `eq-test.jsx`, dodaj do `questions` array:**
```javascript
{
  id: 21,
  text: "Twoje pytanie?",
  options: {
    a: "Opcja A",
    b: "Opcja B"
  },
  category: "samoświadomość", // lub inna kategoria
  scoring: { a: 1, b: 0 }
}
```

### Dodanie nowej kategorii

**1. Dodaj do `categoryInfo`:**
```javascript
nowaKategoria: {
  icon: Heart,  // z lucide-react
  color: "from-yellow-400 to-orange-600",
  title: "Nowa Kategoria",
  description: "Opis...",
  tips: ["Porada 1", "Porada 2"]
}
```

**2. Zaktualizuj logikę punktacji w `calculateResults()`**

---

## 🚀 Najczęstsze modyfikacje

### 1. Dodaj logo (10 min)
```jsx
// W Intro screen, dodaj:
<img src="/logo.png" alt="Logo" className="w-32 mb-6" />
```

### 2. Zmień liczbę pytań na stronie (5 min)
- Domyślnie: 1 pytanie/strona
- Jeśli chcesz więcej: zmodyfikuj logikę `currentQuestion`

### 3. Dodaj timer (15 min)
```jsx
const [timeLeft, setTimeLeft] = useState(300); // 5 minut

useEffect(() => {
  const timer = setInterval(() => {
    setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
  }, 1000);
  return () => clearInterval(timer);
}, []);

// Wyświetl:
<div>Pozostało: {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</div>
```

### 4. Zapisz wyniki w bazie (Supabase - 30 min)
```javascript
// Zainstaluj: npm install @supabase/supabase-js

import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  'YOUR_SUPABASE_URL',
  'YOUR_SUPABASE_KEY'
)

// Po calculateResults():
await supabase
  .from('test_results')
  .insert([
    { user_email: email, scores: results }
  ])
```

### 5. Multi-language (PL/EN) (60 min)
- Użyj `react-i18next`
- Stwórz pliki z tłumaczeniami (`locales/pl.json`, `locales/en.json`)
- Przełącznik języka w header

---

## 🔧 Development workflow

### Praca lokalna:
```bash
npm run dev          # Uruchom dev server
# Edytuj pliki...    # Zmiany są na żywo (hot reload)
npm run build        # Zbuduj dla produkcji
npm run preview      # Podgląd build'u
```

### Deploy:
```bash
# Vercel:
vercel               # Deploy do preview
vercel --prod        # Deploy do production

# Git + Vercel auto-deploy:
git add .
git commit -m "Update"
git push             # Auto-deploy!
```

---

## 📚 Przydatne zasoby

### Dokumentacja:
- **React:** https://react.dev
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Vite:** https://vitejs.dev
- **Lucide Icons:** https://lucide.dev

### Narzędzia:
- **Figma:** Design mockupów
- **Canva:** Tworzenie grafik, PDF
- **Coolors.co:** Palety kolorów
- **Font Awesome:** Ikony

### Learning:
- **YouTube:** "React tutorial", "Tailwind CSS crash course"
- **freeCodeCamp:** Darmowe kursy
- **Scrimba:** Interaktywne tutoriale

---

## 🆘 FAQ Techniczne

**Q: Jak dodać nowy komponent?**
```bash
# Stwórz plik: src/components/NowyKomponent.jsx
import React from 'react';

const NowyKomponent = () => {
  return <div>Hello!</div>
};

export default NowyKomponent;

# Użyj w eq-test.jsx:
import NowyKomponent from './components/NowyKomponent';
```

**Q: Jak debugować?**
```jsx
console.log('Stan:', answers);  // Zobacz w DevTools (F12) → Console
```

**Q: Jak zoptymalizować performance?**
- Użyj `React.memo()` dla komponentów
- Lazy loading: `const Component = React.lazy(() => import('./Component'))`
- Compress images: https://tinypng.com

**Q: Jak dodać SEO?**
- Meta tags w `index.html`
- React Helmet dla dynamicznych meta
- Sitemap i robots.txt

---

**Masz pytania? Nie bój się eksperymentować! Git pozwala cofnąć zmiany. 🚀**

```bash
git checkout .       # Cofnij wszystkie zmiany
git reset --hard     # Twardy reset do ostatniego commita
```
