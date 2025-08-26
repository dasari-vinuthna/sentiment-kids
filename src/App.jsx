import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Heart, 
  Smile, 
  Frown, 
  Meh, 
  ArrowRight, 
  ArrowLeft, 
  Play, 
  BookOpen, 
  Brain, 
  Zap,
  Star,
  Trophy,
  Lightbulb,
  MessageCircle
} from 'lucide-react'
import './App.css'

// Simple sentiment analysis functions
const analyzeSentiment = (text) => {
  const positiveWords = [
    'happy', 'great', 'awesome', 'amazing', 'wonderful', 'excellent', 'fantastic', 
    'love', 'like', 'good', 'nice', 'beautiful', 'perfect', 'best', 'fun', 'joy',
    'excited', 'thrilled', 'delighted', 'pleased', 'satisfied', 'grateful'
  ]
  
  const negativeWords = [
    'sad', 'bad', 'terrible', 'awful', 'horrible', 'disgusting', 'hate', 'dislike',
    'worst', 'angry', 'upset', 'disappointed', 'frustrated', 'annoyed', 'mad',
    'depressed', 'miserable', 'awful', 'dreadful', 'terrible', 'horrible'
  ]
  
  const words = text.toLowerCase().split(/\s+/)
  let positiveCount = 0
  let negativeCount = 0
  
  words.forEach(word => {
    if (positiveWords.includes(word)) positiveCount++
    if (negativeWords.includes(word)) negativeCount++
  })
  
  if (positiveCount > negativeCount) return 'positive'
  if (negativeCount > positiveCount) return 'negative'
  return 'neutral'
}

const getSentimentScore = (text) => {
  const sentiment = analyzeSentiment(text)
  switch (sentiment) {
    case 'positive': return 0.8
    case 'negative': return 0.2
    default: return 0.5
  }
}

// Story data
const storyData = [
  {
    id: 1,
    title: "Meet Alex and the Emotion Detectives!",
    content: "Hi there! I'm Alex, and I'm going to be your guide on this amazing adventure into the world of Sentiment Analysis! 🚀",
    image: "👋",
    type: "intro"
  },
  {
    id: 2,
    title: "What are Emotions?",
    content: "Just like you feel happy when you get ice cream 🍦 or sad when you lose your favorite toy 😢, computers can learn to understand these feelings too!",
    image: "😊",
    type: "concept"
  },
  {
    id: 3,
    title: "The Magic of Words",
    content: "Words are like little emotion carriers! When you say 'I love this game!' the words 'love' and 'game' tell us you're feeling happy!",
    image: "💬",
    type: "concept"
  },
  {
    id: 4,
    title: "Your First Mission",
    content: "Let's practice! Try typing something and see if our emotion detector can figure out how you're feeling!",
    image: "🎯",
    type: "exercise"
  }
]

// Exercise data
const exercises = [
  {
    id: 1,
    question: "How do you think the computer feels about this message?",
    text: "I love this amazing game! It's so much fun!",
    correctAnswer: "positive",
    explanation: "Words like 'love', 'amazing', and 'fun' are positive emotion words!"
  },
  {
    id: 2,
    question: "What about this one?",
    text: "I hate this boring homework. It's terrible.",
    correctAnswer: "negative",
    explanation: "Words like 'hate', 'boring', and 'terrible' show negative feelings."
  },
  {
    id: 3,
    question: "And this message?",
    text: "The weather is okay today.",
    correctAnswer: "neutral",
    explanation: "The word 'okay' is neutral - not really happy or sad!"
  }
]

function App() {
  const [currentStep, setCurrentStep] = useState(0)
  const [userInput, setUserInput] = useState('')
  const [sentimentResult, setSentimentResult] = useState(null)
  const [currentExercise, setCurrentExercise] = useState(0)
  const [userAnswer, setUserAnswer] = useState('')
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  const handleAnalyze = () => {
    if (userInput.trim()) {
      const result = analyzeSentiment(userInput)
      setSentimentResult(result)
    }
  }

  const handleExerciseAnswer = (answer) => {
    setUserAnswer(answer)
    const currentEx = exercises[currentExercise]
    if (answer === currentEx.correctAnswer) {
      setScore(score + 1)
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 3000)
    }
    setShowExplanation(true)
  }

  const nextExercise = () => {
    if (currentExercise < exercises.length - 1) {
      setCurrentExercise(currentExercise + 1)
      setUserAnswer('')
      setShowExplanation(false)
    }
  }

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'positive': return <Smile className="w-8 h-8 text-green-500" />
      case 'negative': return <Frown className="w-8 h-8 text-red-500" />
      default: return <Meh className="w-8 h-8 text-yellow-500" />
    }
  }

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 border-green-300 text-green-800'
      case 'negative': return 'bg-red-100 border-red-300 text-red-800'
      default: return 'bg-yellow-100 border-yellow-300 text-yellow-800'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Brain className="w-8 h-8 text-purple-600" />
              <h1 className="text-2xl font-bold text-gray-800">Emotion Detectives</h1>
            </div>
            <div className="flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <span className="text-sm font-medium text-gray-600">Score: {score}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {currentStep === 0 && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              <div className="mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-6xl mb-4"
                >
                  🎭
                </motion.div>
                <h1 className="text-4xl font-bold text-gray-800 mb-4">
                  Welcome to Emotion Detectives!
                </h1>
                <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                  Learn how computers can understand human emotions through the magic of Sentiment Analysis!
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white p-6 rounded-xl shadow-md"
                >
                  <BookOpen className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Learn Through Stories</h3>
                  <p className="text-gray-600">Follow Alex's adventure to understand emotions!</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white p-6 rounded-xl shadow-md"
                >
                  <Zap className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Interactive Exercises</h3>
                  <p className="text-gray-600">Practice with fun challenges and games!</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-white p-6 rounded-xl shadow-md"
                >
                  <Brain className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Real AI Magic</h3>
                  <p className="text-gray-600">See how computers analyze feelings!</p>
                </motion.div>
              </div>

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                onClick={() => setCurrentStep(1)}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Start the Adventure! 🚀
              </motion.button>
            </motion.div>
          )}

          {currentStep === 1 && (
            <motion.div
              key="story"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                <div className="text-center mb-6">
                  <div className="text-4xl mb-4">{storyData[currentExercise].image}</div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    {storyData[currentExercise].title}
                  </h2>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {storyData[currentExercise].content}
                  </p>
                </div>

                <div className="flex justify-between items-center">
                  <button
                    onClick={() => setCurrentExercise(Math.max(0, currentExercise - 1))}
                    disabled={currentExercise === 0}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>

                  <div className="flex space-x-2">
                    {storyData.map((_, index) => (
                      <div
                        key={index}
                        className={`w-3 h-3 rounded-full ${
                          index === currentExercise ? 'bg-purple-500' : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>

                  {currentExercise < storyData.length - 1 ? (
                    <button
                      onClick={() => setCurrentExercise(currentExercise + 1)}
                      className="flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
                    >
                      <span>Next</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                    >
                      <span>Start Exercises!</span>
                      <Play className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="exercises"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    Exercise {currentExercise + 1} of {exercises.length}
                  </h2>
                  <div className="bg-blue-50 p-4 rounded-lg mb-4">
                    <p className="text-lg text-gray-700 mb-2">
                      {exercises[currentExercise].question}
                    </p>
                    <p className="text-xl font-semibold text-gray-800 italic">
                      "{exercises[currentExercise].text}"
                    </p>
                  </div>
                </div>

                {!showExplanation ? (
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {['positive', 'negative', 'neutral'].map((sentiment) => (
                      <button
                        key={sentiment}
                        onClick={() => handleExerciseAnswer(sentiment)}
                        className="flex flex-col items-center p-4 border-2 border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all duration-200"
                      >
                        {getSentimentIcon(sentiment)}
                        <span className="mt-2 font-semibold capitalize text-gray-700">
                          {sentiment}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6"
                  >
                    <div className="flex items-center space-x-3 mb-4">
                      {userAnswer === exercises[currentExercise].correctAnswer ? (
                        <Star className="w-6 h-6 text-green-500" />
                      ) : (
                        <Lightbulb className="w-6 h-6 text-yellow-500" />
                      )}
                      <h3 className="text-lg font-semibold text-gray-800">
                        {userAnswer === exercises[currentExercise].correctAnswer 
                          ? 'Great job!' 
                          : 'Good try! Here\'s the explanation:'}
                      </h3>
                    </div>
                    <p className="text-gray-700">{exercises[currentExercise].explanation}</p>
                  </motion.div>
                )}

                <div className="flex justify-between items-center">
                  <button
                    onClick={() => setCurrentExercise(Math.max(0, currentExercise - 1))}
                    disabled={currentExercise === 0}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>

                  {showExplanation && currentExercise < exercises.length - 1 && (
                    <button
                      onClick={nextExercise}
                      className="flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
                    >
                      <span>Next Exercise</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}

                  {showExplanation && currentExercise === exercises.length - 1 && (
                    <button
                      onClick={() => setCurrentStep(3)}
                      className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                    >
                      <span>Try It Yourself!</span>
                      <MessageCircle className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              key="interactive"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-800 mb-4">
                    Your Turn to Be an Emotion Detective! 🕵️‍♀️
                  </h2>
                  <p className="text-lg text-gray-600">
                    Type any message and see if our AI can detect the emotions in your words!
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Message:
                    </label>
                    <textarea
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      placeholder="Try typing something like 'I love this amazing game!' or 'This is so boring and terrible'"
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                      rows="4"
                    />
                  </div>

                  <button
                    onClick={handleAnalyze}
                    disabled={!userInput.trim()}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    Analyze My Message! 🔍
                  </button>

                  {sentimentResult && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={`p-6 rounded-lg border-2 ${getSentimentColor(sentimentResult)}`}
                    >
                      <div className="flex items-center space-x-4">
                        {getSentimentIcon(sentimentResult)}
                        <div>
                          <h3 className="text-xl font-bold capitalize">
                            {sentimentResult} Sentiment Detected!
                          </h3>
                          <p className="text-sm opacity-80">
                            Our AI thinks your message shows {sentimentResult} emotions.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className="flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-medium"
                  >
                    <Brain className="w-4 h-4" />
                    <span>Show Advanced Analysis</span>
                  </button>

                  {showAdvanced && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4 p-4 bg-gray-50 rounded-lg"
                    >
                      <h4 className="font-semibold mb-2">How it works:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• We look for positive words like: happy, great, love, amazing</li>
                        <li>• We look for negative words like: sad, bad, hate, terrible</li>
                        <li>• We count them up and decide the overall feeling!</li>
                      </ul>
                    </motion.div>
                  )}
                </div>
              </div>

              <div className="text-center">
                <button
                  onClick={() => setCurrentStep(0)}
                  className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Start Over
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                backgroundColor: ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe'][Math.floor(Math.random() * 5)],
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default App
