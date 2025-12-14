import React, { useState, useEffect } from 'react';
import { ApertureIcon, SparklesIcon, ZapIcon, PlayIcon } from './Icons';

interface LandingProps {
  onStart: () => void;
}

const TICKER_ITEMS = [
    { text: "🔥 Novo roteiro gerado: 'Marketing Digital'", color: "text-orange-400" },
    { text: "🚀 Tendência: IA & Dinheiro Sem Aparecer", color: "text-blue-400" },
    { text: "💎 Estilo Luxo: +89% Retenção detectada", color: "text-emerald-400" },
    { text: "🧠 5.2k Criadores online agora", color: "text-purple-400" },
    { text: "⚡ ViralForge atualizado: v2.5", color: "text-yellow-400" },
    { text: "🌶️ Polêmica gera 3x mais comentários", color: "text-red-400" }
];

export const Landing: React.FC<LandingProps> = ({ onStart }) => {
  const [typedText, setTypedText] = useState("");
  const fullText = "O motor impulsionado por IA para criadores. Gere roteiros, ganchos e conceitos que hackeiam a retenção.";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
        if (index <= fullText.length) {
            setTypedText(fullText.slice(0, index));
            index++;
        } else {
            clearInterval(interval);
        }
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[80vh] text-center space-y-8 md:space-y-12 pb-12 md:pb-20 pt-8 md:pt-0">
      
      {/* Animated Grid Background */}
      <div className="absolute inset-0 z-[-1] overflow-hidden pointer-events-none">
         <div className="absolute inset-0 bg-grid animate-grid-move opacity-30 transform perspective-1000 rotate-x-12 scale-150 origin-top"></div>
      </div>

      {/* Live Ticker */}
      <div className="w-full max-w-4xl mx-auto overflow-hidden opacity-0 animate-enter-smooth relative mb-4 md:mb-0">
         <div className="absolute inset-y-0 left-0 w-8 md:w-32 bg-gradient-to-r from-black to-transparent z-10"></div>
         <div className="absolute inset-y-0 right-0 w-8 md:w-32 bg-gradient-to-l from-black to-transparent z-10"></div>
         
         <div className="flex animate-scroll whitespace-nowrap gap-4 md:gap-8 pl-4">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                <div key={i} className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-white/5 border border-white/5 rounded-full backdrop-blur-sm shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                    <span className={`text-[10px] md:text-xs font-mono font-medium ${item.color}`}>{item.text}</span>
                </div>
            ))}
         </div>
      </div>

      {/* Hero Icon with Float Animation */}
      <div className="relative group cursor-pointer animate-float-slow mt-4 md:mt-0 opacity-0 animate-enter-smooth">
         <div className="absolute -inset-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-2xl opacity-20 group-hover:opacity-50 transition duration-1000 animate-pulse-glow"></div>
         <div className="relative bg-black/40 backdrop-blur-xl rounded-full p-4 md:p-6 border border-white/10 ring-1 ring-white/10 shadow-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-180">
            <ApertureIcon className="w-16 h-16 md:w-20 md:h-20 text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.3)]" />
         </div>
      </div>

      <div className="space-y-6 md:space-y-8 max-w-5xl mx-auto px-4 md:px-4">
        <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] drop-shadow-2xl relative z-10">
          <div className="opacity-0 animate-enter-smooth delay-100">TORNE-SE</div>
          <div className="relative inline-block opacity-0 animate-enter-smooth delay-200">
             <span className="absolute -inset-2 bg-purple-500/20 blur-xl animate-pulse-glow"></span>
             <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-gradient-slow animate-glitch inline-block">
                VIRAL
             </span>
          </div>
        </h1>
        {/* Adjusted container height for mobile responsiveness */}
        <div className="min-h-[100px] md:min-h-[5rem] flex items-start justify-center">
            <p className="text-base md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-light font-mono px-2">
            {typedText}
            <span className="animate-pulse text-blue-500">_</span>
            </p>
        </div>
      </div>

      <div className="opacity-0 animate-enter-smooth delay-400 z-20 w-full px-6 md:w-auto">
        <button
            onClick={onStart}
            className="w-full md:w-auto group relative px-8 md:px-12 py-5 md:py-6 bg-white text-black text-lg md:text-xl font-black uppercase tracking-widest rounded-full hover:scale-105 hover:-translate-y-1 transition-all duration-300 shadow-[0_0_30px_-5px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_-10px_rgba(124,58,237,0.6)] overflow-hidden ring-4 ring-transparent hover:ring-purple-500/30 flex justify-center"
        >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent -translate-x-full group-hover:animate-shimmer skew-x-12"></div>
            <span className="relative z-10 flex items-center gap-3">
            Começar Agora <ZapIcon className="w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:rotate-12 text-purple-600" />
            </span>
        </button>
      </div>

      {/* Feature Cards with Staggered Reveal */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 w-full max-w-6xl px-4 md:px-4 mt-12 md:mt-20 text-left z-10">
        {[
            { icon: ZapIcon, color: "text-yellow-400", title: "Hacking de Retenção", desc: "Ganchos otimizados para evitar a queda nos primeiros 3s." },
            { icon: ApertureIcon, color: "text-blue-400", title: "Direção Visual", desc: "A IA dirige seus ângulos de câmera, luz e B-roll." },
            { icon: SparklesIcon, color: "text-purple-400", title: "Multi-Estilos", desc: "De Psicologia Sombria a Estética de Luxo minimalista." }
        ].map((item, i) => (
            <div 
                key={i} 
                className={`group glass p-6 md:p-8 rounded-3xl hover:bg-white/5 hover:border-white/20 transition-all duration-500 hover:-translate-y-2 opacity-0 animate-enter-smooth`}
                style={{ animationDelay: `${500 + (i * 100)}ms` }}
            >
                <div className="mb-4 md:mb-6 p-3 bg-white/5 w-fit rounded-2xl group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500 shadow-inner">
                    <item.icon className={`w-6 h-6 md:w-8 md:h-8 ${item.color} drop-shadow-lg`} />
                </div>
                <h3 className="text-white font-bold text-lg md:text-xl mb-2 md:mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-colors">{item.title}</h3>
                <p className="text-gray-500 text-sm md:text-base leading-relaxed group-hover:text-gray-400 transition-colors">{item.desc}</p>
            </div>
        ))}
      </div>
    </div>
  );
};