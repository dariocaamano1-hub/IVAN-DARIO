
import React, { useState, useEffect, useRef } from 'react';
import Navigation from './components/Navigation';
import LivePlayer from './components/LivePlayer';
import MusicBar from './components/MusicBar';
import { generateNewsSummaries } from './services/geminiService';
import { NewsItem, GalleryImage } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('live');
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoadingNews, setIsLoadingNews] = useState(false);
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  
  // App Dynamic Content (Editable)
  const [appData, setAppData] = useState(() => {
    const saved = localStorage.getItem('megapress_app_data');
    return saved ? JSON.parse(saved) : {
      mundoHoyTagline: "Información Crítica con Inteligencia Artificial",
      mundoHoyTitle: "EL MUNDO HOY",
      topTenTitle: "EL TOP TEN 10",
      topTenTagline: "Lo más escuchado en la Maquina",
      bellatorTitle: "LIGA BELLATOR",
      bellatorUpcoming: "El coliseo del freestyle profesional. Solo los más fuertes sobreviven a la presión de la máquina.",
      deportesTitle: "DEPORTES EXTREMOS",
      galleryTitle: "ESPACIOS MD",
      galleryTagline: "La mirada de nuestra comunidad sobre el mundo",
      onAirTitle: "MegaPress: El Despertar Urbano",
      onAirHost: "Conducción por DJ Alpha & Carlos Mendez",
      topSongs: [
        { rank: 1, title: "Instinto Animal", category: "PRODUCCIÓN MD", stats: '2M Views' },
        { rank: 2, title: "Barras de Oro", category: "FREESTYLE", stats: '1.5M Views' },
        { rank: 3, title: "Presión Máxima", category: "MEGAPRESS", stats: '900K Views' }
      ]
    };
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    localStorage.setItem('megapress_app_data', JSON.stringify(appData));
  }, [appData]);

  useEffect(() => {
    if (activeSection === 'mundo' && news.length === 0) {
      loadNews();
    }
    if (activeSection === 'gallery' && galleryImages.length === 0) {
      const initialImages: GalleryImage[] = Array(8).fill(0).map((_, i) => ({
        id: `initial-${i}`,
        url: `https://picsum.photos/seed/md-place-${i}/800/800`,
        location: `Studio MD #${i + 1}`,
        uploader: `Usuario_${i * 23}`
      }));
      setGalleryImages(initialImages);
    }
  }, [activeSection]);

  const loadNews = async () => {
    setIsLoadingNews(true);
    const result = await generateNewsSummaries("noticias globales de última hora, entretenimiento y deportes de alto impacto");
    setNews(result.map((item: any) => ({
      ...item,
      image: `https://picsum.photos/seed/news${item.id}/800/500`
    })));
    setIsLoadingNews(false);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newImage: GalleryImage = {
          id: Date.now().toString(),
          url: reader.result as string,
          location: "Nueva Ubicación MD",
          uploader: "Yo"
        };
        setGalleryImages(prev => [newImage, ...prev]);
      };
      reader.readAsDataURL(file);
    }
  };

  const updateAppData = (key: string, value: any) => {
    setAppData(prev => ({ ...prev, [key]: value }));
  };

  const handleEditSong = (index: number, field: string, value: string) => {
    const updatedSongs = [...appData.topSongs];
    updatedSongs[index] = { ...updatedSongs[index], [field]: value };
    updateAppData('topSongs', updatedSongs);
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'live':
        return <LivePlayer />;
      case 'mundo':
        return (
          <div className="space-y-12 animate-in fade-in zoom-in-95 duration-500 pb-20">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-l-4 border-yellow-press pl-6">
              <div className={isAdmin ? "admin-edit-outline" : ""}>
                <h2 
                  contentEditable={isAdmin}
                  onBlur={(e) => updateAppData('mundoHoyTitle', e.currentTarget.innerText)}
                  className="text-6xl font-black text-white italic uppercase tracking-tighter font-brand leading-none"
                  dangerouslySetInnerHTML={{ __html: appData.mundoHoyTitle }}
                />
                <p 
                  contentEditable={isAdmin}
                  onBlur={(e) => updateAppData('mundoHoyTagline', e.currentTarget.innerText)}
                  className="text-zinc-500 mt-2 font-bold tracking-widest uppercase text-xs outline-none"
                >
                  {appData.mundoHoyTagline}
                </p>
              </div>
              <button 
                onClick={loadNews}
                className="bg-yellow-press/10 text-yellow-press border border-yellow-press/30 hover:bg-yellow-press/20 px-6 py-2 rounded-xl font-black text-xs transition-all flex items-center gap-2"
              >
                <i className={`fas fa-rotate ${isLoadingNews ? 'animate-spin' : ''}`}></i> RECARGAR FEED
              </button>
            </header>

            <div className="bg-zinc-900/50 border border-yellow-press/20 rounded-[3rem] p-6 lg:p-8 flex flex-col lg:flex-row gap-8 items-center shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 left-0 bg-yellow-press text-black font-brand text-[9px] font-black px-4 py-1.5 uppercase tracking-widest rounded-br-2xl">
                 SINTONIZANDO SEÑAL MD
               </div>
               
               <div className="w-full lg:w-2/5 aspect-video bg-black rounded-3xl overflow-hidden relative border-2 border-zinc-800 shadow-xl group">
                  <img src="https://picsum.photos/seed/mundo-onair/800/450" className="w-full h-full object-cover grayscale brightness-50" />
                  <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-16 h-16 bg-yellow-press/90 text-black rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                        <i className="fas fa-play ml-1 text-xl"></i>
                     </div>
                  </div>
                  <div className="absolute bottom-4 left-4 flex gap-2">
                     <span className="bg-red-600 text-white text-[8px] font-black px-2 py-0.5 rounded flex items-center gap-1">
                       <span className="w-1 h-1 bg-white rounded-full animate-pulse"></span> REC
                     </span>
                     <span className="bg-black/60 text-white text-[8px] font-bold px-2 py-0.5 rounded backdrop-blur-sm uppercase">1080p MD-LINK</span>
                  </div>
               </div>

               <div className="flex-grow space-y-4 text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start gap-3">
                     <span className="w-3 h-3 bg-yellow-press rounded-full animate-ping"></span>
                     <h3 className="font-brand font-bold text-yellow-press tracking-widest text-sm uppercase">Sonando al Aire</h3>
                  </div>
                  <div className={isAdmin ? "admin-edit-outline" : ""}>
                     <h4 
                        contentEditable={isAdmin}
                        onBlur={(e) => updateAppData('onAirTitle', e.currentTarget.innerText)}
                        className="text-3xl font-black text-white font-brand italic leading-tight uppercase tracking-tighter outline-none"
                      >
                        {appData.onAirTitle}
                      </h4>
                     <p 
                        contentEditable={isAdmin}
                        onBlur={(e) => updateAppData('onAirHost', e.currentTarget.innerText)}
                        className="text-zinc-500 font-bold uppercase text-xs tracking-widest mt-1 outline-none"
                      >
                        {appData.onAirHost}
                      </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                     <div className="flex items-center gap-1">
                        {Array(8).fill(0).map((_, i) => (
                           <div key={i} className={`w-1 bg-yellow-press rounded-full animate-bounce`} style={{ height: `${Math.random() * 20 + 5}px`, animationDelay: `${i * 0.1}s` }}></div>
                        ))}
                     </div>
                     <div className="h-px w-12 bg-zinc-800"></div>
                     <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Señal de Audio 24/7 Digital</span>
                  </div>
               </div>

               <div className="lg:border-l border-zinc-800 lg:pl-8 flex flex-col items-center justify-center gap-2">
                  <button className="bg-white text-black font-black px-6 py-3 rounded-2xl hover:bg-yellow-press transition-colors font-brand text-xs uppercase tracking-tighter shadow-xl">
                    Sincronizar Audio
                  </button>
                  <p className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest">MD-CONNECT v2.4</p>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {news.map((item) => (
                <article key={item.id} className="group bg-zinc-900/50 rounded-[2rem] overflow-hidden border border-zinc-800 hover:border-yellow-press/50 transition-all hover:-translate-y-2">
                  <div className="aspect-video relative overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 bg-yellow-press text-black text-[10px] font-black px-3 py-1 rounded-md uppercase">
                      {item.category}
                    </div>
                  </div>
                  <div className="p-8 space-y-4">
                    <h3 className="text-2xl font-black leading-none group-hover:text-yellow-press transition-colors font-brand">{item.title}</h3>
                    <p className="text-zinc-400 text-sm line-clamp-3 leading-relaxed font-medium">{item.summary}</p>
                    <button className="text-yellow-press text-xs font-black uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                      Detalles Completos <i className="fas fa-chevron-right"></i>
                    </button>
                  </div>
                </article>
              ))}
              {isLoadingNews && Array(3).fill(0).map((_, i) => (
                <div key={i} className="bg-zinc-900 h-[450px] rounded-[2rem] animate-pulse border border-zinc-800"></div>
              ))}
            </div>
          </div>
        );
      case 'top10':
        return (
          <div className="max-w-5xl mx-auto space-y-12 py-6">
            <div className={`text-center space-y-4 ${isAdmin ? "admin-edit-outline" : ""}`}>
              <h2 
                contentEditable={isAdmin}
                onBlur={(e) => updateAppData('topTenTitle', e.currentTarget.innerText)}
                className="text-7xl font-black text-white italic uppercase tracking-tighter font-brand leading-none outline-none"
              >
                {appData.topTenTitle}
              </h2>
              <div className="w-32 h-2 bg-yellow-press mx-auto rounded-full"></div>
              <p 
                contentEditable={isAdmin}
                onBlur={(e) => updateAppData('topTenTagline', e.currentTarget.innerText)}
                className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-xs outline-none"
              >
                {appData.topTenTagline}
              </p>
            </div>
            <div className="bg-zinc-900/30 rounded-[3rem] border border-zinc-800 p-4 shadow-2xl">
              {appData.topSongs.map((item: any, idx: number) => (
                <div key={idx} className="flex items-center gap-8 p-6 border-b border-zinc-800/50 last:border-0 hover:bg-yellow-press/5 transition-all rounded-[2rem] group cursor-pointer relative">
                  <span className={`text-6xl font-black italic min-w-[100px] font-brand ${item.rank === 1 ? 'text-yellow-press' : 'text-zinc-800'}`}>0{item.rank}</span>
                  <div className={`flex-grow ${isAdmin ? "admin-edit-outline" : ""}`}>
                    <h4 
                      contentEditable={isAdmin}
                      onBlur={(e) => handleEditSong(idx, 'title', e.currentTarget.innerText)}
                      className="font-brand font-bold text-xl group-hover:text-yellow-press transition-colors uppercase outline-none"
                    >
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span 
                        contentEditable={isAdmin}
                        onBlur={(e) => handleEditSong(idx, 'category', e.currentTarget.innerText)}
                        className="text-[10px] text-zinc-500 font-black tracking-widest uppercase outline-none"
                      >
                        {item.category}
                      </span>
                      <span className="w-1 h-1 bg-zinc-700 rounded-full"></span>
                      <span 
                        contentEditable={isAdmin}
                        onBlur={(e) => handleEditSong(idx, 'stats', e.currentTarget.innerText)}
                        className="text-[10px] text-yellow-press font-bold uppercase outline-none"
                      >
                        {item.stats}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <button className="w-12 h-12 rounded-full border-2 border-zinc-700 flex items-center justify-center hover:bg-yellow-press hover:border-yellow-press hover:text-black transition-all">
                      <i className="fas fa-play text-sm"></i>
                    </button>
                  </div>
                </div>
              ))}
              {isAdmin && (
                <button 
                  onClick={() => updateAppData('topSongs', [...appData.topSongs, { rank: appData.topSongs.length + 1, title: 'Nueva Canción', category: 'EDITAR', stats: '0 Views' }])}
                  className="w-full py-4 text-yellow-press font-black uppercase text-xs hover:bg-yellow-press/5 transition-all"
                >
                  + Agregar Canción
                </button>
              )}
            </div>
          </div>
        );
      case 'bellator':
        return (
          <div className="space-y-12">
            <div className="relative h-96 rounded-[3rem] overflow-hidden border-4 border-yellow-press shadow-[0_0_50px_rgba(250,204,21,0.2)]">
              <img src="https://picsum.photos/seed/freestyle-md/1920/1080" className="w-full h-full object-cover grayscale contrast-125" />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent flex flex-col justify-center p-12 md:p-20">
                <div className="inline-block bg-yellow-press text-black px-4 py-1 font-brand text-xs font-black uppercase mb-4 tracking-widest w-fit">PRÓXIMA BATALLA</div>
                <h2 
                  contentEditable={isAdmin}
                  onBlur={(e) => updateAppData('bellatorTitle', e.currentTarget.innerText)}
                  className={`text-6xl md:text-8xl font-black text-white italic uppercase leading-none font-brand outline-none ${isAdmin ? "admin-edit-outline" : ""}`}
                >
                  {appData.bellatorTitle}
                </h2>
                <p 
                  contentEditable={isAdmin}
                  onBlur={(e) => updateAppData('bellatorUpcoming', e.currentTarget.innerText)}
                  className={`text-zinc-400 max-w-xl mt-6 font-bold text-lg uppercase tracking-tight outline-none ${isAdmin ? "admin-edit-outline" : ""}`}
                >
                  {appData.bellatorUpcoming}
                </p>
                <div className="mt-10 flex gap-6">
                  <button className="bg-yellow-press text-black font-black px-12 py-4 rounded-2xl shadow-xl hover:scale-105 transition-all uppercase tracking-widest">Inscribirse Ahora</button>
                  <button className="bg-white/10 text-white backdrop-blur-md border border-white/20 font-black px-12 py-4 rounded-2xl hover:bg-white/20 transition-all uppercase tracking-widest">Calendario</button>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-8">
                <h3 className="text-3xl font-black font-brand italic border-b-2 border-zinc-800 pb-4 uppercase">BATALLAS DESTACADAS</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="bg-zinc-900 p-6 rounded-[2rem] border border-zinc-800 flex items-center gap-5 hover:border-yellow-press transition-colors group">
                      <div className="relative">
                        <img src={`https://picsum.photos/seed/mc${i}/200/200`} className="w-20 h-20 rounded-2xl object-cover border-2 border-zinc-700 grayscale group-hover:grayscale-0 transition-all" />
                        <div className="absolute -bottom-2 -right-2 bg-yellow-press text-black w-8 h-8 rounded-lg flex items-center justify-center font-black italic">VS</div>
                      </div>
                      <div className="flex-grow">
                        <div className="font-brand font-bold text-sm text-white">CHAMP VS ROOKIE</div>
                        <div className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mt-1">Round Final • MegaPress MD</div>
                      </div>
                      <button className="w-10 h-10 bg-zinc-800 text-yellow-press rounded-xl hover:bg-yellow-press hover:text-black transition-all"><i className="fas fa-play"></i></button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-zinc-900 rounded-[3rem] p-10 border border-zinc-800 shadow-2xl space-y-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-press/5 blur-3xl rounded-full"></div>
                <h3 className="text-2xl font-brand font-bold flex items-center gap-3 text-yellow-press">
                  <i className="fas fa-bolt text-yellow-press"></i> RANKING PRO
                </h3>
                <div className="space-y-6">
                  {['IRON MC', 'MEGAPRESS', 'MD FLOW', 'TITAN', 'STEEL'].map((name, i) => (
                    <div key={i} className="flex justify-between items-center group cursor-default">
                      <div className="flex items-center gap-4">
                        <span className={`text-xl font-brand font-black italic ${i === 0 ? 'text-yellow-press' : 'text-zinc-700'}`}>0{i+1}</span>
                        <span className="font-black text-white tracking-widest uppercase group-hover:text-yellow-press transition-colors">{name}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-yellow-press font-black text-sm">{4500 - (i * 300)} PTS</div>
                        <div className="text-[8px] text-zinc-600 font-bold uppercase">Liga Bellator 2024</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 'deportes':
        return (
          <div className="space-y-12">
            <div className="flex items-center gap-6">
              <h2 
                contentEditable={isAdmin}
                onBlur={(e) => updateAppData('deportesTitle', e.currentTarget.innerText)}
                className={`text-6xl font-black text-white italic uppercase tracking-tighter font-brand leading-none outline-none ${isAdmin ? "admin-edit-outline" : ""}`}
              >
                {appData.deportesTitle}
              </h2>
              <div className="flex-grow h-1 bg-zinc-800 rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'MMA NIGHT', icon: 'fa-hand-fist', color: 'bg-yellow-press', tag: 'MAQUINA' },
                { title: 'MTB DOWNHILL', icon: 'fa-bicycle', color: 'bg-zinc-800', tag: 'VELOCIDAD' },
                { title: 'BOXING MD', icon: 'fa-gavel', color: 'bg-yellow-press', tag: 'POTENCIA' },
                { title: 'STREET SKATE', icon: 'fa-skating', color: 'bg-zinc-800', tag: 'ESTILO' },
              ].map((sport, i) => (
                <div key={i} className="relative group cursor-pointer overflow-hidden rounded-[2.5rem] border-2 border-zinc-800 hover:border-yellow-press transition-all duration-500 shadow-xl">
                  <img src={`https://picsum.photos/seed/mega-sport${i}/500/700`} className="w-full h-80 object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-8 flex flex-col justify-end">
                    <div className={`${sport.color === 'bg-yellow-press' ? 'bg-yellow-press text-black' : 'bg-black text-white'} w-10 h-10 rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                      <i className={`fas ${sport.icon} text-lg`}></i>
                    </div>
                    <span className="text-[10px] font-black text-yellow-press tracking-[0.3em] uppercase mb-1">{sport.tag}</span>
                    <h4 className="text-2xl font-brand font-bold text-white uppercase leading-none">{sport.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'gallery':
        return (
          <div className="space-y-12 animate-in fade-in duration-500">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className={isAdmin ? "admin-edit-outline" : ""}>
                <h2 
                  contentEditable={isAdmin}
                  onBlur={(e) => updateAppData('galleryTitle', e.currentTarget.innerText)}
                  className="text-6xl font-black text-white italic uppercase tracking-tighter font-brand outline-none"
                >
                  {appData.galleryTitle}
                </h2>
                <p 
                  contentEditable={isAdmin}
                  onBlur={(e) => updateAppData('galleryTagline', e.currentTarget.innerText)}
                  className="text-zinc-500 font-bold uppercase tracking-widest text-xs mt-2 outline-none"
                >
                  {appData.galleryTagline}
                </p>
              </div>
              <div className="flex gap-4">
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  className="hidden" 
                />
                <button 
                  onClick={handleUploadClick}
                  className="bg-yellow-press text-black font-black px-8 py-3 rounded-2xl flex items-center gap-3 shadow-[0_0_20px_rgba(250,204,21,0.3)] hover:scale-105 transition-all uppercase tracking-widest text-sm"
                >
                  <i className="fas fa-cloud-arrow-up"></i> COMPARTIR LUGAR
                </button>
              </div>
            </header>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {galleryImages.map((img) => (
                <div key={img.id} className="group relative aspect-square rounded-[2rem] overflow-hidden cursor-pointer border-2 border-zinc-800 hover:border-yellow-press transition-all duration-500">
                  <img src={img.url} className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                    <p className="text-yellow-press text-xs font-black uppercase tracking-widest mb-1">
                      <i className="fas fa-location-crosshairs mr-2"></i> {img.location}
                    </p>
                    <p className="text-white text-[10px] font-bold">REGISTRADO POR {img.uploader.toUpperCase()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'contact':
        return (
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 py-10">
            <div className="lg:w-1/2 space-y-10">
              <div className="space-y-4">
                <h2 className="text-7xl font-black text-white italic uppercase leading-none font-brand">GANA CON <br/><span className="text-yellow-press">LA MAQUINA</span></h2>
                <div className="w-24 h-3 bg-yellow-press rounded-full"></div>
              </div>
              <p className="text-zinc-400 text-xl leading-relaxed font-medium">
                Únete a la élite de la Maquina MegaPress MD. Sorteamos kits profesionales, pases VIP a batallas de freestyle y equipos de transmisión de última generación.
              </p>
            </div>
            <div className="lg:w-1/2 bg-zinc-900 rounded-[3.5rem] p-10 md:p-14 border border-zinc-800 shadow-[0_0_80px_rgba(0,0,0,1)] relative">
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-yellow-press rounded-3xl flex items-center justify-center rotate-12 shadow-2xl">
                <i className="fas fa-gift text-black text-3xl"></i>
              </div>
              <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); alert('¡REGISTRO EXITOSO! La Maquina MegaPress MD te contactará pronto.'); }}>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-yellow-press uppercase tracking-[0.2em] ml-2">Identificación Completa</label>
                  <input type="text" placeholder="Tu nombre en la Maquina..." className="w-full bg-black border-2 border-zinc-800 rounded-2xl py-5 px-8 text-white focus:border-yellow-press outline-none transition-all placeholder:text-zinc-700" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-yellow-press uppercase tracking-[0.2em] ml-2">Canal de Contacto (Email)</label>
                  <input type="email" placeholder="directo@correo.com" className="w-full bg-black border-2 border-zinc-800 rounded-2xl py-5 px-8 text-white focus:border-yellow-press outline-none transition-all placeholder:text-zinc-700" required />
                </div>
                <button type="submit" className="w-full bg-yellow-press text-black font-black py-6 rounded-2xl shadow-[0_0_30px_rgba(250,204,21,0.3)] hover:shadow-yellow-press/50 transition-all active:scale-[0.98] uppercase tracking-[0.3em] font-brand">
                  ENTRAR EN LA MAQUINA
                </button>
              </form>
            </div>
          </div>
        );
      default:
        return <div className="text-yellow-press font-brand p-20 text-center animate-pulse">SISTEMA EN CARGA...</div>;
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-black">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main className="flex-grow p-4 md:p-12 mb-44 md:mb-32 lg:mb-32 overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          {renderSection()}
        </div>
      </main>

      <MusicBar />

      {/* Floating Admin Toggle */}
      <button 
        onClick={() => setIsAdmin(!isAdmin)}
        className={`fixed bottom-24 right-6 w-14 h-14 rounded-full flex items-center justify-center z-[100] transition-all duration-500 shadow-2xl ${
          isAdmin ? 'bg-red-600 text-white rotate-45' : 'bg-yellow-press text-black hover:scale-110 pwa-install-prompt'
        }`}
        title={isAdmin ? "Cerrar Edición" : "Modo Edición"}
      >
        <i className={`fas ${isAdmin ? 'fa-save' : 'fa-gear'} text-xl`}></i>
      </button>

      {isAdmin && (
        <div className="fixed bottom-32 right-24 bg-black border border-yellow-press/50 p-4 rounded-2xl z-[100] animate-in slide-in-from-bottom-5 duration-300 shadow-2xl">
          <p className="text-[10px] font-black text-yellow-press uppercase tracking-widest mb-1">MÉTODO DE EDICIÓN ACTIVO</p>
          <p className="text-zinc-400 text-[10px]">Haz clic en los textos resaltados para modificar el contenido en tiempo real.</p>
        </div>
      )}
    </div>
  );
};

export default App;
