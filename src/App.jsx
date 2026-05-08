import { useRef, useEffect, useState } from 'react';

import music from './assets/music.mp3';
import foto1 from './assets/foto1.jpg';
import foto2 from './assets/foto2.jpg';
import foto3 from './assets/foto3.jpg';

export default function App() {

  const audioRef = useRef(null);

  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  const playMusic = () => {
    audioRef.current.play();
  };

  const daysTogether = () => {
    const start = new Date("2023-05-08");
    const today = new Date();
    const diff = today - start;
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  };

  if (showIntro) {
    return (
      <div className="h-screen bg-black flex flex-col justify-center items-center text-white overflow-hidden relative">

        <div className="absolute w-[500px] h-[500px] bg-pink-500/20 blur-[120px] rounded-full"></div>

        <h1 className="text-5xl md:text-7xl font-black text-center animate-pulse bg-gradient-to-r from-pink-300 to-red-500 text-transparent bg-clip-text z-10">
          Tengo Algo
          <br />
          Importante Que Decirte ❤️
        </h1>

        <p className="mt-8 text-2xl text-pink-200 animate-bounce z-10">
          ✨ Prepárate ✨
        </p>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">

      <audio ref={audioRef} loop>
        <source src={music} type="audio/mp3" />
      </audio>

      {/* Fondo */}
      <div className="absolute inset-0 bg-gradient-to-b from-pink-950 via-black to-rose-950"></div>

      {/* Estrellas */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="star top-[10%] left-[20%]"></div>
        <div className="star top-[25%] left-[70%]"></div>
        <div className="star top-[40%] left-[35%]"></div>
        <div className="star top-[60%] left-[80%]"></div>
        <div className="star top-[75%] left-[15%]"></div>
        <div className="star top-[85%] left-[55%]"></div>

      </div>

      {/* Luces */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-pink-500/20 blur-[150px] rounded-full"></div>

      {/* Corazones */}
      <div className="absolute top-20 left-20 text-5xl animate-bounce">
        ❤️
      </div>

      <div className="absolute top-40 right-20 text-4xl animate-pulse">
        💖
      </div>

      <div className="absolute bottom-40 left-10 text-6xl animate-pulse">
        💕
      </div>

      <div className="absolute bottom-20 right-20 text-5xl animate-bounce">
        💘
      </div>

      {/* HERO */}
      <section className="relative z-10 min-h-screen flex flex-col justify-center items-center text-center px-6 animate-[fadeIn_2s_ease-in-out]">

        <div className="mb-6 px-6 py-2 rounded-full border border-pink-400/30 bg-white/10 backdrop-blur-lg text-pink-200 animate-pulse">
          ✨ Nuestra Historia ✨
        </div>

        <h1 className="text-6xl md:text-8xl font-black bg-gradient-to-r from-pink-300 via-red-400 to-rose-500 text-transparent bg-clip-text leading-tight animate-pulse">
          Feliz 3 Años ✨
          <br />
          mi amor ❤️
        </h1>

        <p className="mt-8 max-w-2xl text-xl text-gray-300 leading-relaxed">
         <span className="typing-text">
  Gracias por estos 3 años tan increíbles.</span>

        </p>
        <p className="mt-8 max-w-2xl text-xl text-gray-300 leading-relaxed">
        <span className="typing-text">Cada momento contigo ha sido especial 💖</span>

        </p>

        <button
          onClick={playMusic}
          className="mt-10 px-10 py-4 rounded-full bg-gradient-to-r from-pink-500 to-red-500 text-white text-xl font-bold shadow-[0_0_40px_rgba(255,0,100,0.5)] hover:shadow-[0_0_60px_rgba(255,0,120,0.8)] hover:scale-110 transition duration-300 animate-bounce"
        >
          🎵 Toca Aquí Mi Amor ❤️
        </button>

      </section>

      {/* CONTADOR */}
      <section className="relative z-10 py-20 px-6 flex justify-center">

        <div className="bg-white/10 backdrop-blur-xl border border-pink-400/20 rounded-[40px] p-12 text-center shadow-[0_0_70px_rgba(255,0,120,0.25)]">

          <h2 className="text-4xl font-bold text-pink-300 mb-6">
            Tiempo Juntos 💞
          </h2>

          <p className="text-8xl font-black text-white animate-pulse">
            {daysTogether()}
          </p>

          <p className="text-2xl mt-4 text-pink-100">
            días de amor ❤️
          </p>

        </div>

      </section>

     {/* CARTA */}
      <section className="relative z-10 py-24 px-6 flex justify-center">

        <div className="max-w-4xl bg-white/10 backdrop-blur-xl border border-white/10 rounded-[45px] p-12 text-center shadow-2xl">

          <div className="text-7xl mb-6 animate-pulse">
            💌
          </div>

          <h2 className="text-5xl font-black text-pink-200 mb-10">
            Una Carta Para Ti ❤️
          </h2>

          <p className="text-2xl text-gray-200 leading-relaxed mb-6">
            Gracias por estar conmigo en cada momento.
            Gracias por apoyarme y hacerme feliz todos los días.
          </p>

          <p className="text-2xl text-gray-200 leading-relaxed mb-6">
            Eres la niña más bonita del mundo y te amo tanto que no me alcanzaría el día para describir cuánto te amo 💖
          </p>
          <p className="text-4xl font-black text-red-300 mt-10 animate-pulse">
            Siempre Tú ❤️
          </p>

        </div>

      </section>

      {/* GALERÍA */}
      <section className="relative z-10 py-24 px-6">

        <h2 className="text-5xl text-center font-black text-pink-200 mb-14">
          Nuestros Recuerdos 📸
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <img
            src={foto1}
            className="rounded-[35px] shadow-2xl hover:scale-110 hover:rotate-1 transition duration-500 border border-pink-400/20 object-cover h-[500px] w-full"
          />

          <img
            src={foto2}
            className="rounded-[35px] shadow-2xl hover:scale-110 hover:rotate-1 transition duration-500 border border-pink-400/20 object-cover h-[500px] w-full"
          />

          <img
            src={foto3}
            className="rounded-[35px] shadow-2xl hover:scale-110 hover:rotate-1 transition duration-500 border border-pink-400/20 object-cover h-[500px] w-full"
          />

        </div>

      </section>

      {/* FOOTER */}
      <footer className="relative z-10 py-10 text-center text-pink-200 border-t border-white/10">

        Te amo Chiqui ❤️

      </footer>

    </div>
  );
}