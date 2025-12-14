
import React, { useState, useEffect, useMemo } from 'react';
import { generateViralContent, generateThumbnailImage, generateViralIdeas, generateSceneImage } from '../services/geminiService';
import { ViralContent, ViralStyle, Platform, ViralIdea } from '../types';
import { SparklesIcon, ZapIcon, CopyIcon, CheckIcon, ShareIcon, ImageIcon, DownloadIcon, RefreshIcon, LightbulbIcon, ArrowRightIcon, FilmIcon } from './Icons';

const STYLES: { id: ViralStyle; label: string; color: string }[] = [
  { id: 'Motivational', label: '🔥 Motivacional', color: 'bg-orange-500/20 border-orange-500/50 hover:bg-orange-500/30 text-orange-200' },
  { id: 'Luxury', label: '💎 Luxo', color: 'bg-emerald-500/20 border-emerald-500/50 hover:bg-emerald-500/30 text-emerald-200' },
  { id: 'Controversial', label: '🌶️ Polêmico', color: 'bg-red-500/20 border-red-500/50 hover:bg-red-500/30 text-red-200' },
  { id: 'Dark Psychology', label: '🧠 Psicologia', color: 'bg-purple-900/40 border-purple-500/50 hover:bg-purple-500/30 text-purple-200' },
  { id: 'Educational', label: '📚 Educacional', color: 'bg-blue-500/20 border-blue-500/50 hover:bg-blue-500/30 text-blue-200' },
  { id: 'Storytelling', label: '📖 Storytelling', color: 'bg-pink-500/20 border-pink-500/50 hover:bg-pink-500/30 text-pink-200' },
  { id: 'Comedy', label: '😂 Comédia', color: 'bg-yellow-500/20 border-yellow-500/50 hover:bg-yellow-500/30 text-yellow-200' },
];

const PLATFORMS: Platform[] = ['TikTok', 'Instagram Reels', 'YouTube Shorts', 'YouTube Long'];

const DURATIONS = [
    "5 Minutos",
    "8 Minutos",
    "12 Minutos",
    "15+ Minutos"
];

const LOADING_PHRASES = [
  "Analisando padrões virais...",
  "Calculando retenção de audiência...",
  "Otimizando ganchos psicológicos...",
  "Forjando seu viral...",
  "Sincronizando com o algoritmo..."
];

export const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'script' | 'ideas' | 'storyboard'>('script');
  
  // State for Script Generator
  const [topic, setTopic] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<ViralStyle>('Motivational');
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>('TikTok');
  const [selectedDuration, setSelectedDuration] = useState<string>('8 Minutos');
  
  const [loading, setLoading] = useState(false);
  const [loadingPhraseIndex, setLoadingPhraseIndex] = useState(0);
  const [result, setResult] = useState<ViralContent | null>(null);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  // State for Idea Generator
  const [niche, setNiche] = useState('');
  const [ideas, setIdeas] = useState<ViralIdea[]>([]);
  const [loadingIdeas, setLoadingIdeas] = useState(false);

  // Thumbnail Image Generation State
  const [thumbImage, setThumbImage] = useState<string | null>(null);
  const [isGeneratingThumb, setIsGeneratingThumb] = useState(false);

  // Storyboard State
  const [generatingSceneIndex, setGeneratingSceneIndex] = useState<number | null>(null);

  // Cycling loading phrases
  useEffect(() => {
    let interval: number;
    if (loading) {
      interval = window.setInterval(() => {
        setLoadingPhraseIndex((prev) => (prev + 1) % LOADING_PHRASES.length);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  // Particles Configuration
  const particles = useMemo(() => {
    return Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      x: `${(Math.random() - 0.5) * 300}px`,
      y: `${(Math.random() - 0.5) * 100}px`,
      size: Math.random() * 4 + 2,
      color: ['bg-blue-400', 'bg-purple-400', 'bg-pink-400', 'bg-white'][Math.floor(Math.random() * 4)],
      delay: `${Math.random() * 1}s`
    }));
  }, []);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setResult(null);
    setThumbImage(null); 
    
    try {
      const data = await generateViralContent(
        topic, 
        selectedStyle, 
        selectedPlatform,
        selectedPlatform === 'YouTube Long' ? selectedDuration : undefined
      );
      setResult(data);
    } catch (e) {
      alert("Falha ao forjar conteúdo viral. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateIdeas = async () => {
    setLoadingIdeas(true);
    setIdeas([]);
    try {
      const data = await generateViralIdeas(niche || "Tendências Gerais");
      setIdeas(data);
    } catch (e) {
      alert("Falha ao gerar ideias.");
    } finally {
      setLoadingIdeas(false);
    }
  };

  const selectIdea = (idea: ViralIdea) => {
    setTopic(`${idea.title}: ${idea.concept}`);
    setActiveTab('script');
  };

  const handleGenerateImage = async () => {
    if (!result) return;
    setIsGeneratingThumb(true);
    // Lógica para definir proporção
    const ratio = selectedPlatform === 'YouTube Long' ? '16:9' : '9:16';
    
    try {
      const base64Image = await generateThumbnailImage(topic, selectedStyle, result.thumbnail_text, ratio);
      setThumbImage(base64Image);
    } catch (e) {
      alert("Falha ao gerar imagem da thumbnail. Tente novamente.");
    } finally {
      setIsGeneratingThumb(false);
    }
  };

  const handleGenerateSceneImage = async (index: number) => {
    if (!result) return;
    setGeneratingSceneIndex(index);
    const ratio = selectedPlatform === 'YouTube Long' ? '16:9' : '9:16';
    const scene = result.script[index];

    try {
        const image = await generateSceneImage(scene.visual_description, selectedStyle, ratio);
        
        // Update the specific scene with the generated image
        const newScript = [...result.script];
        newScript[index] = { ...scene, image_url: image };
        setResult({ ...result, script: newScript });

    } catch (e) {
        alert("Falha ao gerar imagem para a cena.");
    } finally {
        setGeneratingSceneIndex(null);
    }
  };

  const handleDownloadImage = () => {
    if (!thumbImage) return;
    const link = document.createElement('a');
    link.href = thumbImage;
    link.download = `viralforge-thumb-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyToClipboard = (text: string, section: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const isLongForm = selectedPlatform === 'YouTube Long';

  // Result View (Script)
  if (result && (activeTab === 'script' || activeTab === 'storyboard')) {
    return (
      <div className="max-w-6xl mx-auto space-y-6 md:space-y-8 pb-20">
        {/* Header Result */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/10 pb-6 md:pb-8 opacity-0 animate-enter-smooth">
          <div className="w-full md:w-auto">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-2 py-1 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 whitespace-nowrap">
                {selectedPlatform} {isLongForm && `• ${selectedDuration}`}
              </span>
              <span className="px-2 py-1 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20 whitespace-nowrap">
                {STYLES.find(s => s.id === selectedStyle)?.label}
              </span>
            </div>
            <h2 className="text-2xl md:text-5xl font-black text-white tracking-tight leading-tight">{result.title}</h2>
          </div>
          
          <div className="w-full md:w-auto flex items-center justify-between md:justify-start gap-4 glass p-4 rounded-2xl">
             <div className="flex flex-col items-end border-r border-white/10 pr-4">
                <span className="text-[9px] md:text-[10px] font-bold text-gray-500 uppercase tracking-widest whitespace-nowrap">Score Viral</span>
                <span className="text-2xl md:text-3xl font-black text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.3)]">{result.estimated_virality_score}%</span>
             </div>
             <div className="flex flex-col gap-2 flex-1 md:flex-none">
                 <button 
                   onClick={handleGenerate}
                   className="flex justify-center px-4 py-2 text-xs font-bold bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-all hover:scale-105 items-center gap-2 shadow-[0_0_20px_-5px_rgba(124,58,237,0.5)] active:scale-95 whitespace-nowrap w-full"
                 >
                   <SparklesIcon className="w-3 h-3" />
                   Variação
                 </button>
                 <button 
                   onClick={() => setResult(null)}
                   className="justify-center px-4 py-2 text-xs font-bold text-gray-400 hover:text-white transition-colors border border-white/10 rounded-lg hover:bg-white/5 active:bg-white/10 whitespace-nowrap w-full"
                 >
                   Novo Vídeo
                 </button>
             </div>
          </div>
        </div>
        
        {/* Navigation Tabs for Result */}
        <div className="flex gap-4 border-b border-white/10 pb-1">
             <button 
                onClick={() => setActiveTab('script')}
                className={`px-4 py-2 text-sm font-bold uppercase tracking-widest border-b-2 transition-colors ${activeTab === 'script' ? 'border-purple-500 text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
             >
                Roteiro
             </button>
             <button 
                onClick={() => setActiveTab('storyboard')}
                className={`px-4 py-2 text-sm font-bold uppercase tracking-widest border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'storyboard' ? 'border-blue-500 text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
             >
                <FilmIcon className="w-4 h-4" /> Storyboard AI
             </button>
        </div>

        {activeTab === 'script' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Main Script Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hook Section - Stagger 1 */}
            <div className="opacity-0 animate-enter-smooth delay-100 bg-gradient-to-br from-zinc-900 to-black border border-blue-500/30 rounded-3xl p-6 md:p-8 relative group overflow-hidden shadow-2xl hover:border-blue-500/50 transition-colors">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.6)]"></div>
              <div className="flex justify-between items-start mb-4 md:mb-6">
                 <h3 className="text-xl md:text-2xl font-black text-white flex items-center gap-3">
                   <div className="p-2 bg-blue-500/20 rounded-lg"><ZapIcon className="w-5 h-5 md:w-6 md:h-6 text-blue-400" /></div>
                   O Gancho (0-3s)
                 </h3>
                 <button onClick={() => copyToClipboard(result.hook, 'hook')} className="text-gray-400 hover:text-white hover:bg-white/10 p-2 rounded-lg transition-all active:scale-90">
                   {copiedSection === 'hook' ? <CheckIcon className="w-5 h-5 text-green-500" /> : <CopyIcon className="w-5 h-5" />}
                 </button>
              </div>
              <p className="text-lg md:text-3xl text-white font-bold leading-tight tracking-tight">
                "{result.hook}"
              </p>
            </div>

            {/* Script Breakdown - Stagger 2 */}
            <div className="opacity-0 animate-enter-smooth delay-200 glass p-6 md:p-8 rounded-3xl">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-8 gap-4">
                <h3 className="text-lg md:text-xl font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-6 md:h-8 bg-purple-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]"></span>
                    Roteiro Passo a Passo
                </h3>
                <button 
                  onClick={() => copyToClipboard(result.script.map(s => `${s.audio_script}`).join('\n'), 'script')}
                  className="w-full md:w-auto text-[10px] md:text-xs font-bold flex justify-center items-center gap-2 px-3 py-3 md:py-2 md:px-4 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 transition-all hover:scale-105 border border-white/5 active:scale-95"
                >
                  {copiedSection === 'script' ? <CheckIcon className="w-4 h-4 text-green-500" /> : <CopyIcon className="w-4 h-4" />}
                  Copiar Tudo
                </button>
              </div>
              
              <div className="space-y-6 md:space-y-8">
                {result.script.map((scene, idx) => (
                  <div key={idx} className="relative pl-6 md:pl-8 border-l-2 border-white/5 hover:border-purple-500/50 transition-colors pb-6 md:pb-8 last:pb-0 last:border-0 group duration-300">
                    <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-zinc-900 border-2 border-white/10 group-hover:border-purple-500 group-hover:scale-125 transition-all text-[10px] flex items-center justify-center text-gray-400 z-10 shadow-lg">
                      {scene.scene_number}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6">
                      <div className="md:col-span-3">
                        <span className="text-[10px] uppercase tracking-widest text-blue-400 font-bold mb-2 block">Áudio / Narração</span>
                        <p className="text-white font-medium text-lg md:text-xl leading-snug group-hover:text-blue-100 transition-colors">"{scene.audio_script}"</p>
                      </div>
                      <div className="md:col-span-2 bg-black/20 p-4 rounded-xl border border-white/5 group-hover:border-white/10 transition-colors">
                         <span className="text-[10px] uppercase tracking-widest text-purple-400 font-bold mb-2 block flex justify-between">
                             Visual
                             <span className="text-gray-500">{scene.duration_seconds}s</span>
                         </span>
                         <p className="text-gray-400 text-xs md:text-sm italic leading-relaxed">{scene.visual_description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Info - Stagger 3 */}
          <div className="space-y-6 opacity-0 animate-enter-smooth delay-300">
             {/* Thumbnail Section */}
             <div className="glass p-6 rounded-3xl hover:border-white/20 transition-colors">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Thumbnail Viral {isLongForm && '(16:9)'}</h4>
                
                {/* Ajuste dinâmico da proporção da caixa de visualização */}
                <div className={`${isLongForm ? 'aspect-video' : 'aspect-[9/16]'} bg-black rounded-2xl relative overflow-hidden group border border-white/10 shadow-2xl transition-all duration-500`}>
                  {/* Background Effects for Placeholder */}
                  {!thumbImage && (
                    <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-800 to-black z-0">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-purple-600/20 rounded-full blur-[80px] transform translate-x-10 -translate-y-10 animate-float-medium"></div>
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-600/20 rounded-full blur-[80px] transform -translate-x-10 translate-y-10 animate-float-slow"></div>
                        <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"></div>
                    </div>
                  )}

                  {/* Loading State */}
                  {isGeneratingThumb && (
                    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md">
                        <div className="relative">
                            <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <SparklesIcon className="w-6 h-6 text-white animate-pulse" />
                            </div>
                        </div>
                        <span className="mt-4 text-xs font-black text-blue-400 animate-pulse tracking-[0.2em]">CRIANDO ARTE...</span>
                    </div>
                  )}

                  {/* Content & Action Layer */}
                  <div className="relative z-10 w-full h-full">
                      {thumbImage ? (
                          <div className="w-full h-full relative">
                            <img src={thumbImage} alt="Thumbnail Gerada" className="absolute inset-0 w-full h-full object-cover animate-fade-in" />
                            {/* Overlay Controls */}
                            <div className="absolute inset-0 bg-black/40 md:bg-black/80 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-4 backdrop-blur-sm p-4">
                                <button 
                                    onClick={handleDownloadImage}
                                    className="w-full max-w-[140px] py-3 bg-white text-black text-xs font-black uppercase tracking-widest rounded-full hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.3)] active:scale-95"
                                >
                                    <DownloadIcon className="w-4 h-4" /> Salvar
                                </button>
                                <button 
                                    onClick={handleGenerateImage}
                                    className="w-full max-w-[140px] py-3 bg-white/10 backdrop-blur text-white border border-white/20 text-xs font-black uppercase tracking-widest rounded-full hover:bg-white/20 transition-colors flex items-center justify-center gap-2 active:scale-95"
                                >
                                    <RefreshIcon className="w-4 h-4" /> Regenerar
                                </button>
                            </div>
                          </div>
                      ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                              {/* Text Preview in Background */}
                              <div className="absolute inset-0 flex items-center justify-center opacity-40 pointer-events-none overflow-hidden p-8">
                                <p className="font-black text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 uppercase leading-[0.9] text-center transform rotate-[-5deg] scale-110 filter blur-[1px]">
                                    {result.thumbnail_text}
                                </p>
                              </div>
                              
                              {/* Big Center Action Button */}
                              <button 
                                onClick={handleGenerateImage}
                                disabled={isGeneratingThumb}
                                className="group relative z-20 px-6 py-4 md:px-8 md:py-5 bg-white text-black font-black uppercase tracking-widest rounded-2xl shadow-[0_0_40px_-10px_rgba(255,255,255,0.5)] hover:scale-105 hover:shadow-[0_0_60px_-10px_rgba(255,255,255,0.8)] transition-all active:scale-95 flex items-center gap-3 overflow-hidden border border-white"
                              >
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                                <div className="p-2 bg-black rounded-full text-white group-hover:scale-110 transition-transform">
                                    <ImageIcon className="w-4 h-4" />
                                </div>
                                <span className="text-xs md:text-sm">Gerar Thumbnail</span>
                              </button>
                              
                              <p className="absolute bottom-6 text-[10px] text-white/40 uppercase tracking-widest font-medium">
                                  IA Vision • {isLongForm ? '16:9' : '9:16'}
                              </p>
                          </div>
                      )}
                  </div>
                </div>
             </div>

             {/* Caption & Hashtags */}
             <div className="glass p-6 rounded-3xl">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Legenda</h4>
                  <button onClick={() => copyToClipboard(result.caption, 'caption')} className="text-gray-400 hover:text-white p-1 hover:bg-white/10 rounded-lg transition-colors active:scale-90">
                   {copiedSection === 'caption' ? <CheckIcon className="w-4 h-4 text-green-500" /> : <CopyIcon className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-gray-300 text-xs md:text-sm mb-6 leading-relaxed bg-black/20 p-4 rounded-xl border border-white/5 font-mono">
                    {result.caption}
                </p>
                
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Hashtags Otimizadas</h4>
                <div className="flex flex-wrap gap-2">
                  {result.hashtags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-md text-[10px] font-bold uppercase tracking-wider hover:bg-blue-500/20 cursor-default transition-colors">{tag}</span>
                  ))}
                </div>
             </div>

             {/* CTA */}
             <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-blue-500/20 rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl animate-pulse-glow"></div>
                <h4 className="text-xs font-bold text-blue-300 uppercase tracking-widest mb-2 relative z-10">CTA Estratégico</h4>
                <p className="text-white font-black text-base md:text-lg relative z-10">{result.cta}</p>
             </div>
          </div>
        </div>
        ) : (
            /* STORYBOARD TAB CONTENT */
            <div className="animate-enter-smooth">
                <div className="glass p-6 md:p-8 rounded-3xl">
                     <div className="mb-6">
                        <h3 className="text-2xl font-black text-white mb-2 flex items-center gap-2">
                            <FilmIcon className="w-6 h-6 text-blue-400" />
                            Storyboard Visual
                        </h3>
                        <p className="text-gray-400 text-sm">Gere imagens conceituais para cada cena do seu vídeo. Ideal para passar para editores ou visualizar a narrativa.</p>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {result.script.map((scene, idx) => (
                            <div key={idx} className="bg-zinc-900/50 border border-white/5 rounded-2xl overflow-hidden group hover:border-blue-500/30 transition-all flex flex-col">
                                {/* Image Area */}
                                <div className={`relative w-full ${isLongForm ? 'aspect-video' : 'aspect-[9/16]'} bg-black`}>
                                    {scene.image_url ? (
                                        <>
                                            <img src={scene.image_url} alt={`Cena ${scene.scene_number}`} className="w-full h-full object-cover animate-fade-in" />
                                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-sm">
                                                <a 
                                                    href={scene.image_url} 
                                                    download={`scene-${scene.scene_number}.png`}
                                                    className="p-2 bg-white text-black rounded-full hover:scale-110 transition-transform"
                                                    title="Baixar"
                                                >
                                                    <DownloadIcon className="w-4 h-4" />
                                                </a>
                                                <button 
                                                    onClick={() => handleGenerateSceneImage(idx)}
                                                    className="p-2 bg-white/10 text-white border border-white/20 rounded-full hover:bg-white/20 transition-colors"
                                                    title="Regenerar"
                                                >
                                                    <RefreshIcon className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-zinc-900">
                                             {generatingSceneIndex === idx ? (
                                                 <div className="flex flex-col items-center gap-2">
                                                     <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                                                     <span className="text-[10px] uppercase font-bold text-blue-400 animate-pulse">Renderizando...</span>
                                                 </div>
                                             ) : (
                                                <button 
                                                    onClick={() => handleGenerateSceneImage(idx)}
                                                    className="px-4 py-3 bg-white/5 border border-white/10 hover:bg-blue-600 hover:border-blue-500 text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all hover:scale-105 active:scale-95 flex items-center gap-2 group/btn"
                                                >
                                                    <ImageIcon className="w-4 h-4 text-gray-400 group-hover/btn:text-white" />
                                                    Gerar Visual
                                                </button>
                                             )}
                                        </div>
                                    )}
                                    <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur rounded text-[10px] font-bold text-white border border-white/10">
                                        Cena {scene.scene_number}
                                    </div>
                                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 backdrop-blur rounded text-[10px] font-mono text-gray-300 border border-white/10">
                                        {scene.duration_seconds}s
                                    </div>
                                </div>
                                
                                {/* Description Area */}
                                <div className="p-4 flex-1 flex flex-col">
                                    <p className="text-gray-300 text-xs italic mb-2 line-clamp-3 hover:line-clamp-none transition-all cursor-default" title={scene.visual_description}>
                                        "{scene.visual_description}"
                                    </p>
                                    <div className="mt-auto pt-3 border-t border-white/5">
                                        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">Áudio</p>
                                        <p className="text-gray-400 text-xs line-clamp-2">"{scene.audio_script}"</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                     </div>
                </div>
            </div>
        )}

      </div>
    );
  }

  // Dashboard Form with Tabs
  return (
    <div className="max-w-4xl mx-auto animate-enter-smooth pb-20">
      
      {/* Title */}
      <div className="text-center mb-8 md:mb-10">
        <h1 className="text-4xl md:text-7xl font-black text-white mb-4 md:mb-6 tracking-tighter leading-none drop-shadow-2xl">
          FORJE SEU <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-gradient-slow">VIRAL</span>
        </h1>
        <p className="text-gray-400 text-sm md:text-xl font-light">Engenharia de atenção para redes sociais.</p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
            <button
                onClick={() => setActiveTab('script')}
                className={`px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'script' ? 'bg-zinc-800 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}
            >
                Criar Roteiro
            </button>
            <button
                onClick={() => setActiveTab('ideas')}
                className={`px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === 'ideas' ? 'bg-zinc-800 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}
            >
                <LightbulbIcon className="w-3 h-3" /> Gerar Ideias
            </button>
        </div>
      </div>

      {/* IDEA GENERATOR TAB */}
      {activeTab === 'ideas' && (
        <div className="space-y-8">
            <div className="glass-strong p-6 md:p-10 rounded-[2rem] shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500"></div>
                
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.6)]"></span>
                    Seu Nicho ou Tópico (Opcional)
                </label>
                
                <div className="flex gap-4 flex-col md:flex-row">
                    <input
                        type="text"
                        value={niche}
                        onChange={(e) => setNiche(e.target.value)}
                        placeholder="Ex: Fitness, Marketing, Pets (Deixe vazio para aleatório)"
                        className="flex-1 bg-black/60 text-white placeholder-gray-600 px-6 py-4 rounded-xl border border-white/10 focus:outline-none focus:border-yellow-500/50 transition-colors"
                    />
                    <button
                        onClick={handleGenerateIdeas}
                        disabled={loadingIdeas}
                        className="px-8 py-4 bg-yellow-600 hover:bg-yellow-500 text-white font-bold rounded-xl uppercase tracking-widest text-xs transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed min-w-[160px]"
                    >
                        {loadingIdeas ? 'Pensando...' : 'Brainstorm'}
                    </button>
                </div>
            </div>

            {/* Ideas Grid */}
            {ideas.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-enter-smooth">
                    {ideas.map((idea, idx) => (
                        <div key={idx} className="glass p-6 rounded-2xl border border-white/5 hover:border-yellow-500/30 transition-all hover:-translate-y-1 group">
                            <div className="flex justify-between items-start mb-4">
                                <span className={`text-[10px] font-bold px-2 py-1 rounded border uppercase tracking-wider ${
                                    idea.difficulty === 'Iniciante' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                                    idea.difficulty === 'Intermediário' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                                    'bg-red-500/10 text-red-400 border-red-500/20'
                                }`}>
                                    {idea.difficulty}
                                </span>
                                <div className="p-2 bg-white/5 rounded-full group-hover:bg-yellow-500/20 transition-colors">
                                    <ZapIcon className="w-4 h-4 text-gray-400 group-hover:text-yellow-400" />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-yellow-100">{idea.title}</h3>
                            <p className="text-gray-400 text-sm mb-4 leading-relaxed">{idea.concept}</p>
                            
                            <div className="mb-6 p-3 bg-black/30 rounded-lg border border-white/5">
                                <p className="text-xs text-gray-500 font-mono"><span className="text-purple-400 font-bold">Por que viraliza:</span> {idea.why_it_works}</p>
                            </div>

                            <button 
                                onClick={() => selectIdea(idea)}
                                className="w-full py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all active:scale-95 group-hover:border-yellow-500/30"
                            >
                                Usar esta Ideia <ArrowRightIcon className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
      )}

      {/* SCRIPT GENERATOR TAB (Original UI) */}
      {activeTab === 'script' && (
      <div className="space-y-6 md:space-y-8 glass-strong p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
        
        {/* Input */}
        <div className={`space-y-3 md:space-y-4 transition-all duration-500 ${loading ? 'opacity-50 grayscale' : ''}`}>
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></span>
            Tema do Vídeo
          </label>
          <div className="relative group/input">
            <div className={`absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl opacity-0 transition duration-500 blur ${!loading ? 'group-focus-within/input:opacity-100' : ''}`}></div>
            <textarea
              disabled={loading}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Ex: Como ganhar dinheiro com IA em 2025 sem aparecer..."
              className={`relative w-full bg-black/60 text-white placeholder-gray-600 px-4 py-4 md:px-6 md:py-5 rounded-xl border border-white/10 focus:outline-none focus:ring-0 focus:border-transparent resize-none h-32 md:h-36 text-base md:text-lg font-medium shadow-inner transition-all ${loading ? 'cursor-not-allowed' : ''}`}
            />
          </div>
        </div>

        {/* Style Selection */}
        <div className="space-y-3 md:space-y-4">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]"></span>
            Vibe / Estilo
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
            {STYLES.map((style) => {
               const isSelected = selectedStyle === style.id;
               return (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    disabled={loading}
                    className={`relative overflow-hidden px-3 py-3 md:px-4 md:py-4 rounded-xl border text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all duration-300 transform 
                      ${isSelected 
                        ? `${style.color} shadow-[0_0_20px_-5px_rgba(255,255,255,0.1)] scale-[1.02]`
                        : 'bg-zinc-900/50 border-white/5 text-gray-500 hover:text-gray-300 hover:border-white/10 hover:bg-zinc-800'
                      }
                      ${loading && isSelected ? 'animate-pulse ring-1 ring-white/50 z-10' : ''}
                      ${loading && !isSelected ? 'opacity-20 grayscale scale-95' : ''}
                      ${!loading ? 'active:scale-95' : ''}
                    `}
                  >
                    {/* Shimmer Effect for Loading & Selected */}
                    {loading && isSelected && (
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-shimmer-fast skew-x-12 pointer-events-none"></div>
                    )}
                    <span className="relative z-10">{style.label}</span>
                  </button>
               );
            })}
          </div>
        </div>

        {/* Platform Selection */}
        <div className={`space-y-3 md:space-y-4 transition-all duration-500 ${loading ? 'opacity-50 grayscale' : ''}`}>
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
             <span className="w-1.5 h-1.5 rounded-full bg-pink-500 shadow-[0_0_8px_rgba(236,72,153,0.6)]"></span>
             Plataforma
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-1 md:gap-0 md:flex bg-transparent md:bg-black/40 p-0 md:p-1.5 rounded-xl md:rounded-2xl md:border border-white/10 backdrop-blur-sm">
            {PLATFORMS.map((p) => (
              <button
                key={p}
                disabled={loading}
                onClick={() => setSelectedPlatform(p)}
                className={`py-3 md:py-3 rounded-xl md:rounded-xl text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all duration-300 flex-1 ${
                  selectedPlatform === p 
                    ? 'bg-zinc-800 text-white shadow-lg ring-1 ring-white/10' 
                    : 'bg-zinc-900/50 md:bg-transparent text-gray-500 hover:text-gray-300 hover:bg-white/5 border md:border-none border-white/5'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
        
        {/* DURATION SELECTOR (YouTube Long Only) */}
        {selectedPlatform === 'YouTube Long' && (
             <div className="space-y-3 md:space-y-4 animate-enter-smooth">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]"></span>
                    Duração Alvo
                </label>
                <div className="flex bg-black/40 p-1.5 rounded-xl border border-white/10">
                    {DURATIONS.map((d) => (
                         <button
                            key={d}
                            disabled={loading}
                            onClick={() => setSelectedDuration(d)}
                            className={`flex-1 py-3 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                                selectedDuration === d 
                                ? 'bg-zinc-800 text-white shadow-lg border border-white/10' 
                                : 'text-gray-500 hover:text-white'
                            }`}
                         >
                            {d}
                         </button>
                    ))}
                </div>
             </div>
        )}

        {/* Action Button Container OR Inline Loading State */}
        <div className="relative w-full min-h-[80px] flex items-center justify-center">
            {loading ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center animate-fade-in z-20">
                     {/* Particles Background in this container */}
                     <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        {particles.map((p) => (
                            <div
                                key={p.id}
                                className={`absolute rounded-full ${p.color} animate-particle opacity-0`}
                                style={{
                                    width: p.size,
                                    height: p.size,
                                    '--x': p.x,
                                    '--y': p.y,
                                    animationDelay: p.delay
                                } as React.CSSProperties}
                            ></div>
                        ))}
                    </div>
                    
                    <div className="flex flex-col items-center gap-2 bg-black/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 shadow-2xl z-10 animate-pulse-glow">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className="w-4 h-4 border-2 border-t-blue-500 border-r-purple-500 border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                                <div className="absolute inset-0 bg-blue-500 blur-sm opacity-50 rounded-full"></div>
                            </div>
                            <span className="text-xs md:text-sm font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 animate-shimmer whitespace-nowrap">
                                {LOADING_PHRASES[loadingPhraseIndex]}
                            </span>
                        </div>
                    </div>
                </div>
            ) : (
                /* Main Button */
                <button
                onClick={handleGenerate}
                disabled={!topic.trim()}
                className={`relative z-10 w-full py-5 md:py-6 rounded-xl md:rounded-2xl font-black text-base md:text-lg uppercase tracking-[0.2em] transition-all duration-500 overflow-hidden group/btn ${
                    !topic.trim() ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed opacity-50' : 'text-white shadow-[0_0_40px_-10px_rgba(124,58,237,0.5)] hover:shadow-[0_0_60px_-15px_rgba(124,58,237,0.8)] hover:-translate-y-1'
                }`}
                >
                {topic.trim() && (
                    <>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:animate-shimmer skew-x-12"></div>
                    </>
                )}
                <span className="relative z-10 flex items-center justify-center gap-3">
                    <SparklesIcon className={`w-4 h-4 md:w-5 md:h-5 ${topic.trim() ? 'animate-pulse'