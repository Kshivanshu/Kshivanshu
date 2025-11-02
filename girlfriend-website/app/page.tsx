"use client"

import { useState, useEffect } from 'react';

export default function Home() {
  const [showMessage, setShowMessage] = useState(false);
  const [hearts, setHearts] = useState<Array<{ id: number; left: number; delay: number }>>([]);

  useEffect(() => {
    const timer = setTimeout(() => setShowMessage(true), 500);
    
    // Generate floating hearts
    const heartArray = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5
    }));
    setHearts(heartArray);

    return () => clearTimeout(timer);
  }, []);

  const reasons = [
    "Your smile lights up my world",
    "You make every day better",
    "Your laugh is my favorite sound",
    "You understand me like no one else",
    "You inspire me to be better",
    "Your kindness touches everyone",
    "You're my best friend",
    "You make me feel complete"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100 overflow-hidden relative">
      {/* Floating Hearts Background */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-4xl opacity-20 animate-float"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            top: '100%'
          }}
        >
          ❤️
        </div>
      ))}

      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-12">
        {/* Hero Section */}
        <div className={`text-center transition-all duration-1000 transform ${showMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent animate-gradient">
            Hey Beautiful ✨
          </h1>
          
          <p className="text-2xl md:text-3xl text-gray-700 mb-8 font-light">
            This website is dedicated to you
          </p>

          <div className="inline-block animate-bounce">
            <div className="text-8xl mb-8">💖</div>
          </div>
        </div>

        {/* Reasons Section */}
        <div className={`mt-16 max-w-4xl w-full transition-all duration-1000 delay-500 ${showMessage ? 'opacity-100' : 'opacity-0'}`}>
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Why You're Amazing
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-pink-200"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl">💝</span>
                  <p className="text-lg text-gray-700 font-medium">{reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Message Section */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-1000 ${showMessage ? 'opacity-100' : 'opacity-0'}`}>
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl max-w-2xl border-4 border-pink-300">
            <h3 className="text-3xl font-bold mb-6 text-gray-800">
              A Special Message
            </h3>
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              Every moment with you is a treasure. You bring joy, laughter, and love into my life in ways I never imagined possible. Thank you for being you, for being mine, and for making life so incredibly beautiful.
            </p>
            <div className="flex justify-center gap-4 text-4xl">
              <span className="animate-pulse">💕</span>
              <span className="animate-pulse delay-100">💗</span>
              <span className="animate-pulse delay-200">💖</span>
              <span className="animate-pulse delay-300">💝</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-1500 ${showMessage ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-2xl font-bold text-gray-800">
            I Love You ❤️
          </p>
          <p className="text-lg text-gray-600 mt-2">
            Always and Forever
          </p>
        </div>
      </main>
    </div>
  );
}
