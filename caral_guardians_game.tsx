import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Play, Award, Heart, Sparkles } from 'lucide-react';

const GuardianesDeCara = () => {
  const [gameState, setGameState] = useState('intro'); // intro, video, playing, win, lose
  const [currentStage, setCurrentStage] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [energia, setEnergia] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [videoWatched, setVideoWatched] = useState(false);

  const stages = [
    { name: "El Valle de Supe", icon: "🌾", color: "from-green-600 to-green-800" },
    { name: "El Templo Mayor", icon: "🏛️", color: "from-amber-600 to-amber-800" },
    { name: "La Plaza Circular", icon: "⭕", color: "from-blue-600 to-blue-800" },
    { name: "El Consejo de Sabios", icon: "🔮", color: "from-purple-600 to-purple-800" }
  ];

  const questions = [
    {
      stage: 0,
      question: "¿Qué es Caral?",
      options: [
        "Una civilización moderna",
        "Una de las primeras ciudades de América",
        "Una cultura incaica",
        "Un sitio en México"
      ],
      correct: 1
    },
    {
      stage: 0,
      question: "¿Cuándo floreció la civilización Caral?",
      options: [
        "Hace 2,000 años",
        "Hace más de 5,000 años, alrededor del 3000 a.C.",
        "En la época colonial",
        "Hace 500 años"
      ],
      correct: 1
    },
    {
      stage: 1,
      question: "¿Dónde se ubica la ciudad de Caral?",
      options: [
        "En la sierra peruana",
        "Cerca del río Supe, en la costa norte de Perú",
        "En el desierto de Atacama",
        "En Brasil"
      ],
      correct: 1
    },
    {
      stage: 1,
      question: "¿Cómo era el clima en la zona de Caral hace miles de años?",
      options: [
        "Siempre árido",
        "Más cálido y húmedo, ideal para agricultura",
        "Muy frío",
        "Con nevadas frecuentes"
      ],
      correct: 1
    },
    {
      stage: 2,
      question: "¿Qué tipo de estructuras tenía la ciudad de Caral?",
      options: [
        "Torres altas",
        "Terrazas con plazas y pirámides escalonadas",
        "Castillos medievales",
        "Casas modernas"
      ],
      correct: 1
    },
    {
      stage: 2,
      question: "¿Cuál era la altura de la pirámide mayor de Caral?",
      options: [
        "10 metros",
        "Más de 20 metros",
        "50 metros",
        "5 metros"
      ],
      correct: 1
    },
    {
      stage: 3,
      question: "¿Cuáles eran las principales actividades económicas de los caralinos?",
      options: [
        "Minería y guerra",
        "Agricultura (algodón, frijoles, maíz) y pesca",
        "Comercio de oro",
        "Caza de grandes animales"
      ],
      correct: 1
    },
    {
      stage: 3,
      question: "¿Qué característica destaca de la sociedad Caral?",
      options: [
        "Uso de armas de guerra",
        "Sociedad pacífica centrada en comercio, religión y agricultura",
        "Sistema de escritura avanzado",
        "Guerras constantes"
      ],
      correct: 1
    },
    {
      stage: 3,
      question: "¿Cuáles fueron logros importantes de Caral?",
      options: [
        "Invención de la rueda",
        "Red de caminos, canales de riego y alineación astronómica de pirámides",
        "Construcción de barcos",
        "Fabricación de metal"
      ],
      correct: 1
    },
    {
      stage: 3,
      question: "¿Qué reconocimiento recibió Caral?",
      options: [
        "Premio Nobel",
        "Patrimonio de la Humanidad por la UNESCO en 2009",
        "Capital del Perú antiguo",
        "Ninguno"
      ],
      correct: 1
    }
  ];

  const playSound = (type) => {
    if (!soundEnabled) return;
    const audio = new Audio();
    
    switch(type) {
      case 'correct':
        audio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUKnk7bllHAU2jdXyzn0vBSl+zPDgjkMLD1iy6OyrWBUIQ5zd8sFuJAUuhM/y2Ik2Bhxqvu/knE4LDlOq5O24Zh0GNYzU8s1+MAUofszv4I5DCw9YrufvqVkVCEKb3PK+bSMFLoTP8tuJNgYba77v45tNCw5TquTtt2YdBTWM1PLNfjAFKH7M8N+OQwsPV67n76lZFQhBmtvyvm0jBS6Ez/HaiTYHG2u+7+OaTQsOU6rk7LdmHQU1jNTyzX4wBSh+zPDgjkILD1et5++pWRUIQZra8r5tIwUvhc/x2ok2BxprvP7kmU0LDlOq5Oy3Zh0FNIzU8sx9LwUofs3w4Y5DCg5Xrufw';
        break;
      case 'wrong':
        audio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUKnk7bllHAU2jdXyzn0vBSl+zPDgjkMLD1iy6OyrWBUIQ5zd8sFuJAUuhM/y2Ik2Bhxqvu/knE4LDlOq5O24Zh0GNYzU8s1+MAUofszv4I5DCw9YrufvqVkVCEKb3PK+bSMFLoTP8tuJNgYba77v45tNCw5TquTtt2YdBTWM1PLNfjAFKH7M8N+OQwsPV67n76lZFQhBmtvyvm0jBS6Ez/HaiTYHG2u+7+OaTQsOU6rk7LdmHQU1jNTyzX4wBSh+zPDgjkILD1et5++pWRUIQZra8r5tIwUvhc/x2ok2BxprvP7kmU0LDlOq5Oy3Zh0FNIzU8sx9LwUofs3w4Y5DCg5Xrufw';
        break;
      case 'win':
        audio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUKnk7bllHAU2jdXyzn0vBSl+zPDgjkMLD1iy6OyrWBUIQ5zd8sFuJAUuhM/y2Ik2Bhxqvu/knE4LDlOq5O24Zh0GNYzU8s1+MAUofszv4I5DCw9YrufvqVkVCEKb3PK+bSMFLoTP8tuJNgYba77v45tNCw5TquTtt2YdBTWM1PLNfjAFKH7M8N+OQwsPV67n76lZFQhBmtvyvm0jBS6Ez/HaiTYHG2u+7+OaTQsOU6rk7LdmHQU1jNTyzX4wBSh+zPDgjkILD1et5++pWRUIQZra8r5tIwUvhc/x2ok2BxprvP7kmU0LDlOq5Oy3Zh0FNIzU8sx9LwUofs3w4Y5DCg5Xrufw';
        break;
      default:
        return;
    }
    audio.play().catch(e => console.log('Error playing sound:', e));
  };

  const handleAnswer = (selectedIndex) => {
    const correct = questions[currentQuestion].correct === selectedIndex;
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      playSound('correct');
      setScore(score + 100);
      setEnergia(energia + 25);
      
      setTimeout(() => {
        setShowFeedback(false);
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
          if (questions[currentQuestion + 1].stage !== currentStage) {
            setCurrentStage(questions[currentQuestion + 1].stage);
          }
        } else {
          setGameState('win');
          playSound('win');
        }
      }, 2000);
    } else {
      playSound('wrong');
      setLives(lives - 1);
      
      setTimeout(() => {
        setShowFeedback(false);
        if (lives - 1 <= 0) {
          setGameState('lose');
        }
      }, 2000);
    }
  };

  const resetGame = () => {
    setGameState('intro');
    setCurrentStage(0);
    setCurrentQuestion(0);
    setScore(0);
    setLives(3);
    setEnergia(0);
    setVideoWatched(false);
  };

  const startGame = () => {
    if (!videoWatched) {
      setGameState('video');
    } else {
      setGameState('playing');
    }
  };

  const handleVideoEnd = () => {
    setVideoWatched(true);
    setGameState('playing');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 p-4">
      {/* Header */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-amber-800 to-orange-900 text-white p-6 rounded-t-2xl shadow-2xl">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold flex items-center gap-3">
                <span>🏛️</span>
                Guardianes de Caral
              </h1>
              <p className="text-amber-100 mt-2">La Civilización Más Antigua de América</p>
            </div>
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="bg-amber-700 hover:bg-amber-600 p-3 rounded-full transition-all"
            >
              {soundEnabled ? <Volume2 size={24} /> : <VolumeX size={24} />}
            </button>
          </div>
        </div>

        {/* Intro Screen */}
        {gameState === 'intro' && (
          <div className="bg-white p-8 rounded-b-2xl shadow-2xl">
            <div className="text-center space-y-6">
              <div className="text-6xl animate-bounce">🏛️</div>
              <h2 className="text-3xl font-bold text-amber-900">Bienvenido, Kallpa</h2>
              <div className="bg-gradient-to-r from-amber-100 to-orange-100 p-6 rounded-xl border-2 border-amber-300">
                <p className="text-lg text-gray-700 leading-relaxed">
                  Eres <strong>Kallpa</strong>, un joven aprendiz de sabio en la civilización Caral. 
                  El Gran Sacerdote te ha encomendado una misión sagrada: reunir el conocimiento 
                  ancestral para restaurar los templos y mantener el equilibrio entre el pueblo y la naturaleza.
                </p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
                {stages.map((stage, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-lg border-2 border-amber-200">
                    <div className="text-3xl mb-2">{stage.icon}</div>
                    <div className="text-sm font-semibold text-amber-900">{stage.name}</div>
                  </div>
                ))}
              </div>

              <div className="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-500">
                <p className="text-amber-900 font-semibold">
                  ⚡ Responde correctamente para ganar Energía Espiritual
                  <br />
                  ❤️ Tienes 3 vidas - ¡Úsalas sabiamente!
                </p>
              </div>

              <button
                onClick={startGame}
                className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-4 rounded-xl text-xl font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center gap-3 mx-auto"
              >
                <Play size={24} />
                Comenzar la Aventura
              </button>
            </div>
          </div>
        )}

        {/* Video Screen */}
        {gameState === 'video' && (
          <div className="bg-white p-8 rounded-b-2xl shadow-2xl">
            <div className="text-center space-y-6">
              <h2 className="text-2xl font-bold text-amber-900">Conoce la Historia de Caral</h2>
              <div className="aspect-video w-full max-w-3xl mx-auto rounded-xl overflow-hidden shadow-lg">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/PQQMpBvB-hU?si=-qJRFAYskpeuVnfR"
                  title="Historia de Caral"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
              <button
                onClick={handleVideoEnd}
                className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-4 rounded-xl text-xl font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                Continuar al Juego
              </button>
            </div>
          </div>
        )}

        {/* Game Screen */}
        {gameState === 'playing' && (
          <div className="bg-white rounded-b-2xl shadow-2xl overflow-hidden">
            {/* Stats Bar */}
            <div className="bg-gradient-to-r from-amber-100 to-orange-100 p-4 border-b-4 border-amber-300">
              <div className="flex justify-between items-center flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <Award className="text-amber-600" size={24} />
                  <span className="font-bold text-amber-900">Puntos: {score}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  {[...Array(3)].map((_, i) => (
                    <Heart
                      key={i}
                      size={28}
                      className={i < lives ? "text-red-500 fill-red-500" : "text-gray-300"}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <Sparkles className="text-purple-600" size={24} />
                  <div className="bg-white rounded-full h-6 w-32 overflow-hidden border-2 border-purple-300">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-pink-500 h-full transition-all duration-500"
                      style={{ width: `${energia}%` }}
                    ></div>
                  </div>
                  <span className="font-bold text-purple-900">{energia}%</span>
                </div>
              </div>
            </div>

            {/* Stage Indicator */}
            <div className={`bg-gradient-to-r ${stages[currentStage].color} text-white p-4 text-center`}>
              <div className="text-3xl mb-2">{stages[currentStage].icon}</div>
              <h3 className="text-xl font-bold">{stages[currentStage].name}</h3>
              <p className="text-sm opacity-90">Pregunta {currentQuestion + 1} de {questions.length}</p>
            </div>

            {/* Question Area */}
            <div className="p-8">
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-xl border-2 border-amber-200 mb-6">
                <h3 className="text-2xl font-bold text-amber-900 mb-4">
                  {questions[currentQuestion].question}
                </h3>
              </div>

              <div className="grid gap-4">
                {questions[currentQuestion].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => !showFeedback && handleAnswer(idx)}
                    disabled={showFeedback}
                    className={`p-4 rounded-xl text-left font-semibold transition-all transform hover:scale-105 border-2 ${
                      showFeedback && idx === questions[currentQuestion].correct
                        ? 'bg-green-500 text-white border-green-600 shadow-lg'
                        : showFeedback && idx !== questions[currentQuestion].correct
                        ? 'bg-gray-200 text-gray-500 border-gray-300'
                        : 'bg-white hover:bg-amber-50 border-amber-300 hover:border-amber-500 text-amber-900'
                    }`}
                  >
                    <span className="text-lg">{String.fromCharCode(65 + idx)})</span> {option}
                  </button>
                ))}
              </div>

              {/* Feedback */}
              {showFeedback && (
                <div className={`mt-6 p-6 rounded-xl text-center text-white font-bold text-xl animate-pulse ${
                  isCorrect ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 'bg-gradient-to-r from-red-500 to-pink-500'
                }`}>
                  {isCorrect ? '🎉 ¡Correcto! +100 puntos y +25 energía' : '❌ Incorrecto. Has perdido una vida.'}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Win Screen */}
        {gameState === 'win' && (
          <div className="bg-white p-8 rounded-b-2xl shadow-2xl text-center">
            <div className="space-y-6">
              <div className="text-8xl animate-bounce">🏆</div>
              <h2 className="text-4xl font-bold text-amber-900">¡Victoria!</h2>
              <p className="text-2xl text-amber-700">¡Te has convertido en Guardián de la Sabiduría Andina!</p>
              
              <div className="bg-gradient-to-br from-amber-100 to-orange-100 p-8 rounded-xl border-4 border-amber-300">
                <p className="text-xl text-amber-900 mb-4">
                  Has reunido todo el conocimiento ancestral y restaurado los templos de Caral.
                </p>
                <div className="grid grid-cols-2 gap-4 text-left">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-amber-600 font-bold">Puntuación Final</div>
                    <div className="text-3xl font-bold text-amber-900">{score}</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-purple-600 font-bold">Energía Espiritual</div>
                    <div className="text-3xl font-bold text-purple-900">{energia}%</div>
                  </div>
                </div>
              </div>

              <button
                onClick={resetGame}
                className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-4 rounded-xl text-xl font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                Jugar Nuevamente
              </button>
            </div>
          </div>
        )}

        {/* Lose Screen */}
        {gameState === 'lose' && (
          <div className="bg-white p-8 rounded-b-2xl shadow-2xl text-center">
            <div className="space-y-6">
              <div className="text-8xl">😔</div>
              <h2 className="text-4xl font-bold text-red-900">Misión Incompleta</h2>
              <p className="text-xl text-gray-700">
                Has agotado todas tus vidas. Pero no te desanimes, ¡puedes intentarlo de nuevo!
              </p>
              
              <div className="bg-red-50 p-6 rounded-xl border-2 border-red-200">
                <div className="text-red-900">
                  <div className="font-bold mb-2">Puntuación Alcanzada</div>
                  <div className="text-4xl font-bold">{score}</div>
                </div>
              </div>

              <button
                onClick={resetGame}
                className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-4 rounded-xl text-xl font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                Intentar Nuevamente
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="bg-gradient-to-r from-amber-900 to-orange-950 text-amber-100 p-4 rounded-b-2xl text-center mt-0">
          <p className="text-sm">
            🏛️ Caral: Patrimonio de la Humanidad UNESCO 2009 | 5000 años de historia peruana 🇵🇪
          </p>
        </div>
      </div>
    </div>
  );
};

export default GuardianesDeCara;