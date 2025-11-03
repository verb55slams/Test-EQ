import React, { useState, useEffect } from 'react';
import { Brain, Heart, Users, Target, ArrowRight, ArrowLeft, RotateCcw, Download, Sparkles } from 'lucide-react';

// Dane testu z dokumentu
const questions = [
  {
    id: 1,
    text: "Częściej wolę:",
    options: {
      a: "wzbudzać zaufanie u innych ludzi",
      b: "polegać na zaufaniu u innych ludzi"
    },
    category: "samoświadomość",
    scoring: { a: 1, b: 0 }
  },
  {
    id: 2,
    text: "Zawsze szukam relacji z ludźmi, które:",
    options: {
      a: "są wzajemnie korzystne",
      b: "pomogą osiągnąć mój obrany cel"
    },
    category: "relacje",
    scoring: { a: 1, b: 0 }
  },
  {
    id: 3,
    text: "Zaufanie u innych ludzi:",
    options: {
      a: "zdobywam automatycznie, bez większych przeszkód",
      b: "opiera się na mojej relacji z nimi, na wykazaniu mojej niezawodności i szczerości"
    },
    category: "samoregulacja",
    scoring: { a: 0, b: 1 }
  },
  {
    id: 4,
    text: "Jeśli ktoś ma inną perspektywę wykonania określonego zadania:",
    options: {
      a: "staram się go zrozumieć i okazać to",
      b: "jest to dla mnie problemem, ponieważ muszę zmieniać mój tok myślenia"
    },
    category: "umiejętności",
    scoring: { a: 1, b: 0 }
  },
  {
    id: 5,
    text: "Moje emocje na ogół mają:",
    options: {
      a: "silny wpływ na moje zachowanie",
      b: "niewielki lub żaden wpływ na moje zachowanie"
    },
    category: "samoświadomość",
    scoring: { a: 1, b: 0 }
  },
  {
    id: 6,
    text: "Często pomagam ludziom na podstawie:",
    options: {
      a: "zadania, przy których potrzebują pomocy",
      b: "zrozumienia ich potrzeb i uczuć"
    },
    category: "umiejętności",
    scoring: { a: 0, b: 1 }
  },
  {
    id: 7,
    text: "Często staram radzić sobie z trudnymi ludźmi:",
    options: {
      a: "w prosty, nieskomplikowany i bezpośredni sposób",
      b: "zaznaczając własne granice, ale z dyplomacją i taktem"
    },
    category: "relacje",
    scoring: { a: 0, b: 1 }
  },
  {
    id: 8,
    text: "Kiedy muszę działać pod silną presją czasu:",
    options: {
      a: "szybko się rozpraszam i wpadam w popłoch",
      b: "jestem skupiony na danym zadaniu"
    },
    category: "samoregulacja",
    scoring: { a: 0, b: 1 }
  },
  {
    id: 9,
    text: "Moja komunikacja często przyjmuje styl, gdzie:",
    options: {
      a: "wszyscy rozumieją, co mówię",
      b: "dążę do wzajemnego zrozumienia i pełnej wymiany informacji"
    },
    category: "relacje",
    scoring: { a: 0, b: 1 }
  },
  {
    id: 10,
    text: "W ewentualnej pracy:",
    options: {
      a: "staram się działać jako zaufany doradca klienta",
      b: "powiem klientowi to, co chce usłyszeć"
    },
    category: "umiejętności",
    scoring: { a: 1, b: 0 }
  },
  {
    id: 11,
    text: "W delegowaniu zadań kieruję się zasadą, że mocno kreatywne zadanie przydzielam:",
    options: {
      a: "przeważnie tej samej osobie, która może je wykonać i wiem, że zrobi to dobrze",
      b: "wybiorę osobę, która będzie mogła się wykazać i rozwinąć skrzydła"
    },
    category: "relacje",
    scoring: { a: 0, b: 1 }
  },
  {
    id: 12,
    text: "W momencie, gdy mam do podjęcia decyzję i czuję niepewność wywołaną poprzez naciski z otoczenia, przeważnie jestem:",
    options: {
      a: "zdecydowany co do podjęcia ostatecznej decyzji",
      b: "niepewny i ostrożny w podjęciu ostatecznej decyzji"
    },
    category: "samoświadomość",
    scoring: { a: 1, b: 0 }
  },
  {
    id: 13,
    text: "W sytuacjach, które ulegają zmianie:",
    options: {
      a: "muszę się natrudzić, by nadążyć nad nowymi realiami",
      b: "sprawnie przystosowuję się do nowej sytuacji"
    },
    category: "samoregulacja",
    scoring: { a: 0, b: 1 }
  },
  {
    id: 14,
    text: "Wyobraź sobie, że pracujesz w dziale obsługi klienta. Jaki jesteś?",
    options: {
      a: "daję klientowi to, o co prosi, bez zbędnego wnikania",
      b: "staram się zrozumieć potrzeby klienta i dopiero wówczas mogę dopasowywać produkt/usługi"
    },
    category: "umiejętności",
    scoring: { a: 0, b: 1 }
  },
  {
    id: 15,
    text: "Kiedy w dążeniu do obranego celu napotykam poważne trudności:",
    options: {
      a: "zwalniam i próbuję dostosować cele do obecnej sytuacji bądź modyfikuję cel",
      b: "staram się ze wszystkich sił, aby te trudności nie wytrąciły mnie z działania i nie zwalniam w dążeniu do niego"
    },
    category: "samoregulacja",
    scoring: { a: 0, b: 1 }
  },
  {
    id: 16,
    text: "Często wyrażam poglądy, które:",
    options: {
      a: "są niepopularne i wychodzą poza pewne ramy",
      b: "z którymi większość otoczenia się zgadza i opiera je"
    },
    category: "samoświadomość",
    scoring: { a: 1, b: 0 }
  },
  {
    id: 17,
    text: "Przekonywanie ludzi co do mojego zdania na określony temat, to coś co:",
    options: {
      a: "jest dla mnie trudne",
      b: "w czym czuję się bardzo dobrze"
    },
    category: "relacje",
    scoring: { a: 0, b: 1 }
  },
  {
    id: 18,
    text: "Częściej wolę:",
    options: {
      a: "podejmować nowe wyzwania, dołączać do nowych projektów",
      b: "utrzymać stały, regularny stan zajęć, nie wychylać się poza dane projekty"
    },
    category: "samoświadomość",
    scoring: { a: 1, b: 0 }
  },
  {
    id: 19,
    text: "W podążaniu do celu:",
    options: {
      a: "staram się wykraczać poza to, czego się ode mnie wymaga",
      b: "staram się nie wykraczać poza to, czego się ode mnie oczekuje"
    },
    category: "samoregulacja",
    scoring: { a: 1, b: 0 }
  },
  {
    id: 20,
    text: "W rozmowie z innymi ludźmi:",
    options: {
      a: "staram się słuchać to co mają do powiedzenia",
      b: "słucham i zwracam uwagę na sygnały emocjonalne"
    },
    category: "umiejętności",
    scoring: { a: 0, b: 1 }
  }
];

const categoryInfo = {
  samoświadomość: {
    icon: Brain,
    color: "from-blue-400 to-blue-600",
    borderColor: "border-blue-500",
    bgColor: "bg-blue-50",
    textColor: "text-blue-700",
    title: "Samoświadomość",
    description: "Umiejętność rozpoznawania własnych stanów emocjonalnych, wiedza o swoich uczuciach, wartościach, preferencjach oraz możliwościach. Dzięki niej jesteś w stanie odczytać i zrozumieć swoje emocje, a także rozpoznać ich wpływ na wydajność pracy i relacje.",
    tips: [
      "Prowadź dziennik emocji - zapisuj, co czujesz i dlaczego",
      "Praktykuj mindfulness i medytację",
      "Regularnie zadawaj sobie pytanie: 'Co teraz czuję i dlaczego?'",
      "Analizuj swoje reakcje w różnych sytuacjach"
    ]
  },
  samoregulacja: {
    icon: Target,
    color: "from-green-400 to-green-600",
    borderColor: "border-green-500",
    bgColor: "bg-green-50",
    textColor: "text-green-700",
    title: "Samoregulacja",
    description: "Elastyczność w dostosowywaniu się do zmieniających się sytuacji i pokonywaniu przeszkód. To zdolność świadomego reagowania na bodźce zewnętrzne, kontrolowania swoich stanów emocjonalnych oraz umiejętność radzenia sobie ze stresem.",
    tips: [
      "Ćwicz techniki oddechowe i relaksacyjne",
      "Przed reakcją - zrób pauzę i policzy do 10",
      "Ustal jasne cele i plany działania",
      "Rozwijaj nawyk regularnej aktywności fizycznej"
    ]
  },
  umiejętności: {
    icon: Heart,
    color: "from-pink-400 to-pink-600",
    borderColor: "border-pink-500",
    bgColor: "bg-pink-50",
    textColor: "text-pink-700",
    title: "Umiejętności społeczne",
    description: "Empatia, czyli umiejętność doświadczania i rozumienia stanów emocjonalnych innych ludzi. To uświadamianie sobie uczuć, potrzeb i wartości osób z otoczenia oraz chęć pomocy, wsparcia i wrażliwość na drugiego człowieka.",
    tips: [
      "Praktykuj aktywne słuchanie - słuchaj, by zrozumieć, nie odpowiedzieć",
      "Obserwuj mowę ciała i sygnały niewerbalne",
      "Zadawaj pytania otwarte i interesuj się perspektywą innych",
      "Ćwicz stawianie się w sytuacji innych ludzi"
    ]
  },
  relacje: {
    icon: Users,
    color: "from-purple-400 to-purple-600",
    borderColor: "border-purple-500",
    bgColor: "bg-purple-50",
    textColor: "text-purple-700",
    title: "Relacje",
    description: "Wizjonerskie przywództwo, rozwijanie innych, wpływ na otoczenie, słuchanie i wysyłanie jasnych komunikatów. To także zarządzanie konfliktami oraz budowanie i utrzymywanie relacji z innymi.",
    tips: [
      "Buduj sieć kontaktów i pielęgnuj relacje",
      "Dawaj konstruktywny feedback i doceniaj innych",
      "Ucz się rozwiązywania konfliktów w sposób dyplomatyczny",
      "Rozwijaj umiejętności komunikacyjne i asertywność"
    ]
  }
};

const EQTest = () => {
  const [screen, setScreen] = useState('intro'); // intro, test, results
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  // Zapisz postęp w LocalStorage
  useEffect(() => {
    if (Object.keys(answers).length > 0) {
      localStorage.setItem('eqTestAnswers', JSON.stringify(answers));
      localStorage.setItem('eqTestQuestion', currentQuestion.toString());
    }
  }, [answers, currentQuestion]);

  // Wczytaj zapisany postęp
  useEffect(() => {
    const savedAnswers = localStorage.getItem('eqTestAnswers');
    const savedQuestion = localStorage.getItem('eqTestQuestion');
    if (savedAnswers) {
      setAnswers(JSON.parse(savedAnswers));
      if (savedQuestion) setCurrentQuestion(parseInt(savedQuestion));
    }
  }, []);

  const startTest = () => {
    setScreen('test');
    setCurrentQuestion(0);
    setAnswers({});
    localStorage.removeItem('eqTestAnswers');
    localStorage.removeItem('eqTestQuestion');
  };

  const handleAnswer = (answer) => {
    setAnswers({ ...answers, [currentQuestion]: answer });
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateResults = () => {
    const scores = {
      samoświadomość: 0,
      samoregulacja: 0,
      umiejętności: 0,
      relacje: 0
    };

    Object.entries(answers).forEach(([questionIndex, answer]) => {
      const question = questions[parseInt(questionIndex)];
      scores[question.category] += question.scoring[answer];
    });

    setResults(scores);
    setScreen('results');
    localStorage.removeItem('eqTestAnswers');
    localStorage.removeItem('eqTestQuestion');
  };

  const resetTest = () => {
    setScreen('intro');
    setCurrentQuestion(0);
    setAnswers({});
    setResults(null);
  };

  const progress = ((Object.keys(answers).length) / questions.length) * 100;

  // Intro Screen
  if (screen === 'intro') {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} transition-colors duration-300`}>
        <div className="container mx-auto px-4 py-12 max-w-5xl">
          {/* Header */}
          <div className="text-center mb-16 animate-fadeIn">
            <div className="inline-block p-4 bg-white rounded-full shadow-lg mb-6">
              <Sparkles className="w-12 h-12 text-purple-500" />
            </div>
            <h1 className={`text-5xl md:text-6xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              Test Inteligencji<br />Emocjonalnej (EQ)
            </h1>
            <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-2xl mx-auto`}>
              Odkryj swoje emocjonalne supermoce i poznaj siebie lepiej
            </p>
          </div>

          {/* Czym jest EQ */}
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8 mb-12`}>
            <h2 className={`text-3xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              Czym jest Inteligencja Emocjonalna?
            </h2>
            <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-6 leading-relaxed`}>
              Inteligencja emocjonalna (EI, EQ) to <span className="font-semibold">zdolność rozumienia, wykorzystywania i zarządzania własnymi emocjami</span> w pozytywny sposób. To umiejętność, która pomaga w:
            </p>
            
            {/* 3 Kluczowe aspekty */}
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="bg-gradient-to-br from-pink-100 to-pink-50 p-6 rounded-xl border-2 border-pink-200 hover:shadow-lg transition-all">
                <Heart className="w-10 h-10 text-pink-500 mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-3">Relacje i związki</h3>
                <p className="text-gray-700">
                  Głębsza empatia, lepsza komunikacja i autentyczne zrozumienie drugiego człowieka
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-100 to-blue-50 p-6 rounded-xl border-2 border-blue-200 hover:shadow-lg transition-all">
                <Target className="w-10 h-10 text-blue-500 mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-3">Życie zawodowe</h3>
                <p className="text-gray-700">
                  Efektywne przywództwo, współpraca w zespole i odporność na stres
                </p>
              </div>

              <div className="bg-gradient-to-br from-green-100 to-green-50 p-6 rounded-xl border-2 border-green-200 hover:shadow-lg transition-all">
                <Sparkles className="w-10 h-10 text-green-500 mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-3">Szczęście i rozwój</h3>
                <p className="text-gray-700">
                  Wewnętrzna harmonia, samoświadomość i realizacja pełni swojego potencjału
                </p>
              </div>
            </div>
          </div>

          {/* O teście */}
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8 mb-12`}>
            <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              Co zmierzymy w tym teście?
            </h2>
            <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
              Test składa się z <strong>20 pytań</strong>, które pomogą określić Twój poziom w czterech kluczowych obszarach EQ:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {Object.entries(categoryInfo).map(([key, info]) => {
                const Icon = info.icon;
                return (
                  <div key={key} className={`flex items-start gap-3 p-4 ${info.bgColor} rounded-lg`}>
                    <Icon className={`w-6 h-6 ${info.textColor} flex-shrink-0 mt-1`} />
                    <div>
                      <h3 className={`font-semibold ${info.textColor}`}>{info.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{info.description.split('.')[0]}.</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <button
              onClick={startTest}
              className="group bg-gradient-to-r from-purple-500 to-pink-500 text-white px-12 py-4 rounded-full text-xl font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 inline-flex items-center gap-3"
            >
              Rozpocznij test EQ
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-sm text-gray-500 mt-4">Czas: ~5 minut • 20 pytań</p>
          </div>

          {/* Dark mode toggle */}
          <div className="fixed top-4 right-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-3 rounded-full ${darkMode ? 'bg-gray-700 text-yellow-300' : 'bg-white text-gray-700'} shadow-lg`}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Test Screen
  if (screen === 'test') {
    const question = questions[currentQuestion];
    const isAnswered = answers[currentQuestion] !== undefined;
    
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} transition-colors duration-300`}>
        <div className="container mx-auto px-4 py-8 max-w-3xl">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Pytanie {currentQuestion + 1} z {questions.length}
              </span>
              <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {Math.round(progress)}% ukończone
              </span>
            </div>
            <div className={`w-full h-3 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full overflow-hidden`}>
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question card */}
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl p-8 mb-8`}>
            <h2 className={`text-2xl md:text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-800'} leading-relaxed`}>
              {question.text}
            </h2>

            <div className="space-y-4">
              {['a', 'b'].map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  className={`w-full text-left p-6 rounded-xl border-2 transition-all duration-300 ${
                    answers[currentQuestion] === option
                      ? 'border-purple-500 bg-purple-50 shadow-lg scale-[1.02]'
                      : darkMode
                      ? 'border-gray-600 bg-gray-700 hover:border-gray-500 hover:bg-gray-600'
                      : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                      answers[currentQuestion] === option
                        ? 'border-purple-500 bg-purple-500'
                        : darkMode
                        ? 'border-gray-500 bg-gray-600'
                        : 'border-gray-300'
                    }`}>
                      {answers[currentQuestion] === option && (
                        <div className="w-3 h-3 bg-white rounded-full" />
                      )}
                    </div>
                    <div className="flex-1">
                      <span className={`text-sm font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-1 block`}>
                        Opcja {option.toUpperCase()}
                      </span>
                      <p className={`text-lg ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                        {question.options[option]}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center gap-4">
            <button
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                currentQuestion === 0
                  ? 'opacity-40 cursor-not-allowed'
                  : darkMode
                  ? 'bg-gray-700 text-white hover:bg-gray-600'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-lg'
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
              Wstecz
            </button>

            <button
              onClick={nextQuestion}
              disabled={!isAnswered}
              className={`flex items-center gap-2 px-8 py-3 rounded-full font-medium transition-all ${
                !isAnswered
                  ? 'opacity-40 cursor-not-allowed bg-gray-300 text-gray-500'
                  : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
              }`}
            >
              {currentQuestion === questions.length - 1 ? 'Zobacz wyniki' : 'Dalej'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dark mode toggle */}
          <div className="fixed top-4 right-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-3 rounded-full ${darkMode ? 'bg-gray-700 text-yellow-300' : 'bg-white text-gray-700'} shadow-lg`}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Results Screen
  if (screen === 'results' && results) {
    const maxScore = 5;
    const categories = Object.keys(results);

    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} transition-colors duration-300 py-12`}>
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-block p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg mb-6">
              <Sparkles className="w-12 h-12 text-white" />
            </div>
            <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              Twoje wyniki EQ
            </h1>
            <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-2xl mx-auto`}>
              Twój EQ to nie wyrok — to kierunek. Każdy krok w stronę samoświadomości ma znaczenie.
            </p>
          </div>

          {/* Radar Chart (simplified visualization) */}
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8 mb-12`}>
            <h2 className={`text-2xl font-bold mb-8 text-center ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              Twój profil EQ
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category) => {
                const info = categoryInfo[category];
                const Icon = info.icon;
                const score = results[category];
                const percentage = (score / maxScore) * 100;

                return (
                  <div key={category} className={`${info.bgColor} rounded-xl p-6 border-2 ${info.borderColor}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <Icon className={`w-8 h-8 ${info.textColor}`} />
                      <h3 className={`font-bold ${info.textColor} text-lg`}>{info.title}</h3>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-3xl font-bold text-gray-800">{score}</span>
                        <span className="text-sm text-gray-600">/ {maxScore}</span>
                      </div>
                      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${info.color} transition-all duration-1000`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>

                    <p className="text-sm text-gray-700">
                      {score >= 4 ? '🌟 Doskonały poziom!' : 
                       score >= 3 ? '👍 Dobry poziom' :
                       score >= 2 ? '💪 Potencjał do rozwoju' :
                       '🌱 Przestrzeń na wzrost'}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed breakdown */}
          <div className="space-y-6 mb-12">
            {categories.map((category) => {
              const info = categoryInfo[category];
              const Icon = info.icon;
              const score = results[category];

              return (
                <div key={category} className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8`}>
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${info.color}`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                          {info.title}
                        </h3>
                        <span className="text-3xl font-bold text-purple-500">{score}/5</span>
                      </div>
                      <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-4`}>
                        {info.description}
                      </p>

                      <div className={`${info.bgColor} rounded-xl p-6 mt-4`}>
                        <h4 className={`font-semibold ${info.textColor} mb-3 flex items-center gap-2`}>
                          <Sparkles className="w-5 h-5" />
                          Jak rozwijać tę kompetencję:
                        </h4>
                        <ul className="space-y-2">
                          {info.tips.map((tip, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-gray-700 font-bold">•</span>
                              <span className="text-gray-700 text-sm">{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={resetTest}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold bg-white text-gray-700 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              <RotateCcw className="w-5 h-5" />
              Wykonaj test ponownie
            </button>
          </div>

          {/* Footer message */}
          <div className={`text-center mt-12 p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg`}>
            <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'} italic`}>
              "Inteligencja emocjonalna to nie cel, ale podróż ciągłego rozwoju i poznawania siebie."
            </p>
          </div>

          {/* Dark mode toggle */}
          <div className="fixed top-4 right-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-3 rounded-full ${darkMode ? 'bg-gray-700 text-yellow-300' : 'bg-white text-gray-700'} shadow-lg`}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default EQTest;