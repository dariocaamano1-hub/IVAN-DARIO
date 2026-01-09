
import React, { useState, useEffect, useRef } from 'react';

interface DeviceOption {
  id: string;
  label: string;
}

const LivePlayer: React.FC = () => {
  const [isLive, setIsLive] = useState(false);
  const [viewers, setViewers] = useState(482);
  const [resolution, setResolution] = useState('1080p');
  const [bitrate, setBitrate] = useState('6 Mbps');
  
  const [videoDevices, setVideoDevices] = useState<DeviceOption[]>([]);
  const [audioDevices, setAudioDevices] = useState<DeviceOption[]>([]);
  const [selectedVideoId, setSelectedVideoId] = useState<string>('');
  const [selectedAudioId, setSelectedAudioId] = useState<string>('');

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Fetch available media devices
  useEffect(() => {
    const getDevices = async () => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const vDevices = devices
          .filter(d => d.kind === 'videoinput')
          .map(d => ({ id: d.deviceId, label: d.label || `Cámara ${d.deviceId.slice(0, 5)}` }));
        const aDevices = devices
          .filter(d => d.kind === 'audioinput')
          .map(d => ({ id: d.deviceId, label: d.label || `Micrófono ${d.deviceId.slice(0, 5)}` }));

        setVideoDevices(vDevices);
        setAudioDevices(aDevices);
        
        if (vDevices.length > 0) setSelectedVideoId(vDevices[0].id);
        if (aDevices.length > 0) setSelectedAudioId(aDevices[0].id);
      } catch (err) {
        console.error("Error listing devices:", err);
      }
    };

    getDevices();
  }, []);

  const getConstraints = () => {
    const resMap: Record<string, { w: number, h: number }> = {
      '480p': { w: 854, h: 480 },
      '720p': { w: 1280, h: 720 },
      '1080p': { w: 1920, h: 1080 }
    };
    const { w, h } = resMap[resolution] || resMap['720p'];

    return {
      video: {
        deviceId: selectedVideoId ? { exact: selectedVideoId } : undefined,
        width: { ideal: w },
        height: { ideal: h },
        frameRate: { ideal: 30 }
      },
      audio: {
        deviceId: selectedAudioId ? { exact: selectedAudioId } : undefined,
        echoCancellation: true,
        noiseSuppression: true
      }
    };
  };

  const toggleStream = async () => {
    if (!isLive) {
      try {
        const constraints = getConstraints();
        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          streamRef.current = stream;
        }
        setIsLive(true);
      } catch (err) {
        alert("Error al acceder a la cámara o micrófono: " + err);
      }
    } else {
      stopStream();
    }
  };

  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsLive(false);
  };

  const updateStreamConstraints = async () => {
    if (isLive) {
      // Re-initialize stream with new constraints
      stopStream();
      toggleStream();
    }
  };

  useEffect(() => {
    return () => stopStream();
  }, []);

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      <div className="flex-grow relative bg-zinc-900 rounded-[2.5rem] overflow-hidden group aspect-video lg:aspect-auto border-2 border-zinc-800 shadow-2xl">
        {!isLive && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 z-10 backdrop-blur-sm">
            <div className="w-24 h-24 bg-yellow-press rounded-full flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(250,204,21,0.4)]">
              <i className="fas fa-camera text-black text-4xl animate-pulse"></i>
            </div>
            <h2 className="text-3xl font-brand font-bold text-white mb-2">SALA DE PRENSA LISTA</h2>
            <p className="text-zinc-400 text-sm mb-8 font-bold uppercase tracking-widest">Configura tus equipos antes de salir</p>
            <button 
              onClick={toggleStream}
              className="bg-yellow-press text-black font-black px-12 py-5 rounded-full shadow-[0_0_30px_rgba(250,204,21,0.5)] hover:scale-105 transition-transform uppercase tracking-widest"
            >
              Iniciar Mi Transmisión
            </button>
          </div>
        )}

        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          muted 
          className="w-full h-full object-cover bg-black"
        />
        
        {isLive && (
          <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8">
            <div className="flex justify-between items-start pointer-events-auto">
              <div className="flex gap-3">
                <span className="bg-yellow-press text-black text-xs font-black px-3 py-1.5 rounded-lg flex items-center gap-2 uppercase tracking-widest">
                  <span className="w-2.5 h-2.5 bg-black rounded-full animate-pulse"></span>
                  EN EL AIRE
                </span>
                <span className="bg-black/80 text-white text-xs font-bold px-3 py-1.5 rounded-lg backdrop-blur-md border border-white/10">
                  <i className="fas fa-users mr-2 text-yellow-press"></i> {viewers.toLocaleString()}
                </span>
                <span className="bg-black/80 text-white text-[10px] font-black px-3 py-1.5 rounded-lg backdrop-blur-md border border-white/10 uppercase tracking-tighter">
                  {resolution} @ {bitrate}
                </span>
              </div>
              <button onClick={toggleStream} className="bg-red-600 text-white px-5 py-2 rounded-xl font-black text-xs hover:bg-red-700 transition-all pointer-events-auto uppercase shadow-lg active:scale-95">
                DETENER STREAM
              </button>
            </div>

            <div className="space-y-3 pointer-events-auto">
              <div className="inline-block bg-yellow-press text-black px-3 py-1 font-brand text-[10px] font-black uppercase tracking-widest">
                MAQUINA MEGAPRESS MD
              </div>
              <h1 className="text-3xl md:text-5xl font-black text-white italic uppercase leading-none drop-shadow-2xl">
                Transmisión Directa <br/> <span className="text-yellow-press">Sin Filtros</span>
              </h1>
            </div>
          </div>
        )}
      </div>

      {/* Control Sidebar with Settings */}
      <div className="lg:w-96 bg-black border border-zinc-800 rounded-[2.5rem] flex flex-col h-[600px] lg:h-auto overflow-hidden shadow-xl">
        <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
          <h3 className="font-brand font-bold text-xs uppercase tracking-widest text-yellow-press">Configuración Pro</h3>
          <div className="flex gap-2">
            <span className="w-3 h-3 rounded-full bg-yellow-press shadow-[0_0_10px_rgba(250,204,21,0.5)]"></span>
          </div>
        </div>
        
        <div className="flex-grow p-6 overflow-y-auto custom-scrollbar space-y-8">
          {/* Quality Controls */}
          <div className="space-y-4">
            <p className="text-[10px] text-yellow-press font-black uppercase tracking-[0.2em]">Calidad de Salida</p>
            <div className="grid grid-cols-3 gap-2">
              {['480p', '720p', '1080p'].map(res => (
                <button 
                  key={res}
                  onClick={() => { setResolution(res); updateStreamConstraints(); }}
                  className={`py-2 text-[10px] font-black rounded-lg transition-all border ${
                    resolution === res ? 'bg-yellow-press text-black border-yellow-press' : 'bg-zinc-900 text-zinc-500 border-zinc-800 hover:border-zinc-600'
                  }`}
                >
                  {res}
                </button>
              ))}
            </div>
            
            <div className="grid grid-cols-2 gap-2 mt-2">
              {['3 Mbps', '6 Mbps'].map(rate => (
                <button 
                  key={rate}
                  onClick={() => setBitrate(rate)}
                  className={`py-2 text-[10px] font-black rounded-lg transition-all border ${
                    bitrate === rate ? 'bg-zinc-100 text-black border-zinc-100' : 'bg-zinc-900 text-zinc-500 border-zinc-800'
                  }`}
                >
                  {rate}
                </button>
              ))}
            </div>
          </div>

          {/* Device Selection */}
          <div className="space-y-5">
            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em] ml-1">Cámara</label>
              <select 
                value={selectedVideoId}
                onChange={(e) => { setSelectedVideoId(e.target.value); updateStreamConstraints(); }}
                className="w-full bg-zinc-900 border-2 border-zinc-800 text-white rounded-xl py-3 px-4 text-xs focus:border-yellow-press outline-none appearance-none"
              >
                {videoDevices.map(d => <option key={d.id} value={d.id}>{d.label}</option>)}
                {videoDevices.length === 0 && <option>No hay cámaras detectadas</option>}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em] ml-1">Micrófono</label>
              <select 
                value={selectedAudioId}
                onChange={(e) => { setSelectedAudioId(e.target.value); updateStreamConstraints(); }}
                className="w-full bg-zinc-900 border-2 border-zinc-800 text-white rounded-xl py-3 px-4 text-xs focus:border-yellow-press outline-none appearance-none"
              >
                {audioDevices.map(d => <option key={d.id} value={d.id}>{d.label}</option>)}
                {audioDevices.length === 0 && <option>No hay micrófonos detectados</option>}
              </select>
            </div>
          </div>

          {/* Interactive Chat */}
          <div className="pt-4 space-y-4">
            <p className="text-[10px] text-yellow-press font-black uppercase tracking-[0.2em]">Audiencia MD</p>
            <div className="space-y-4">
              {[
                { user: 'Iron_MC', text: '¡Esa resolución se ve brutal!', color: 'text-yellow-400' },
                { user: 'Sara_MD', text: 'Sube el bitrate que hay mucha acción.', color: 'text-zinc-400' },
              ].map((msg, idx) => (
                <div key={idx} className="flex gap-3 items-start animate-in slide-in-from-right duration-300">
                  <div className="w-8 h-8 rounded-full bg-zinc-800 flex-shrink-0 flex items-center justify-center border border-zinc-700">
                    <i className="fas fa-user text-[10px] text-zinc-500"></i>
                  </div>
                  <div>
                    <span className={`font-black text-[10px] block ${msg.color}`}>{msg.user}</span>
                    <span className="text-zinc-300 text-xs leading-tight">{msg.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-zinc-800 bg-zinc-900/30">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Responder al chat..." 
              className="w-full bg-zinc-800 border-2 border-zinc-700 rounded-2xl py-3 px-5 text-sm focus:border-yellow-press outline-none text-white transition-all placeholder:text-zinc-600"
            />
            <button className="absolute right-3 top-2.5 w-8 h-8 bg-yellow-press text-black rounded-xl hover:scale-105 transition-transform flex items-center justify-center shadow-lg">
              <i className="fas fa-paper-plane text-xs"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LivePlayer;
