import React, { useState, useEffect } from 'react';
import api from '../services/api';

const ListaSkeleton = () => (
  <div className="space-y-2 p-4">
    {[1, 2, 3].map((n) => (
      <div key={n} className="animate-pulse bg-white/5 rounded-lg p-4 space-y-2">
        <div className="h-4 bg-white/10 rounded w-3/4"></div>
        <div className="h-3 bg-white/10 rounded w-1/2"></div>
      </div>
    ))}
  </div>
);

const DetalleSkeleton = () => (
  <div className="animate-pulse space-y-4 p-6">
    <div className="h-6 bg-white/10 rounded w-1/3"></div>
    <div className="h-4 bg-white/10 rounded w-1/2"></div>
    <div className="h-24 bg-white/10 rounded"></div>
    <div className="grid grid-cols-2 gap-4">
      <div className="h-16 bg-white/10 rounded"></div>
      <div className="h-16 bg-white/10 rounded"></div>
    </div>
  </div>
);

const LibrosSection = () => {
  const [libros, setLibros] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loadingList, setLoadingList] = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [errorList, setErrorList] = useState(null);
  const [errorDetail, setErrorDetail] = useState(null);

  useEffect(() => {
    fetchLibros();
  }, []);

  const fetchLibros = async () => {
    setLoadingList(true);
    setErrorList(null);
    try {
      const res = await api.get('/libros');
      setLibros(res.data.data);
    } catch {
      setErrorList('Error al cargar libros.');
    } finally {
      setLoadingList(false);
    }
  };

  const handleSelect = async (id) => {
    setLoadingDetail(true);
    setErrorDetail(null);
    setSelected(null);
    try {
      const res = await api.get(`/libros/${id}`);
      setSelected(res.data.data);
    } catch {
      setErrorDetail('Error al cargar detalle del libro.');
    } finally {
      setLoadingDetail(false);
    }
  };

  return (
    <div className="flex grow overflow-hidden">
      <aside className="w-80 md:w-96 flex-none flex flex-col border-r-2 border-white/5 bg-gym-gray overflow-hidden">
        <div className="p-4 bg-black/40 border-b border-white/5">
          <h2 className="text-sm font-black uppercase tracking-wider text-primary">Libros</h2>
        </div>

        {errorList && (
          <div className="p-4 bg-red-600/20 text-red-500 text-[10px] font-bold uppercase">{errorList}</div>
        )}

        <div className="grow overflow-y-auto custom-scrollbar">
          {loadingList ? (
            <ListaSkeleton />
          ) : libros.length === 0 ? (
            <p className="p-8 text-center text-xs font-black uppercase text-slate-700 italic">
              No hay libros disponibles.
            </p>
          ) : (
            <div className="flex flex-col">
              {libros.map((libro) => (
                <div
                  key={libro.id}
                  className={`
                    group cursor-pointer p-5 border-b border-white/5 transition-all duration-200
                    ${selected?.id === libro.id
                      ? 'bg-primary text-white border-l-8 border-l-black -skew-x-2'
                      : 'hover:bg-white/5 text-slate-400'}
                  `}
                  onClick={() => handleSelect(libro.id)}
                >
                  <span className={`text-[9px] font-black uppercase tracking-widest ${selected?.id === libro.id ? 'text-white/50' : 'text-slate-600'}`}>
                    ID #{libro.id} // ISBN: {libro.isbn}
                  </span>
                  <h3 className={`text-xl font-black uppercase italic tracking-tighter mt-1 ${selected?.id === libro.id ? 'text-white' : 'group-hover:text-white'}`}>
                    {libro.titulo}
                  </h3>
                  <span className={`text-[10px] font-bold uppercase mt-2 block ${selected?.id === libro.id ? 'text-black font-black' : 'text-slate-500'}`}>
                    {libro.autor}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>

      <main className="grow flex flex-col bg-[#050505] overflow-hidden relative p-6">
        {loadingDetail ? (
          <DetalleSkeleton />
        ) : errorDetail ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-red-500 text-xs font-black uppercase">{errorDetail}</p>
          </div>
        ) : !selected ? (
          <div className="bg-gym-gray/30 border-2 border-dashed border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
            <h2 className="text-2xl font-black uppercase italic tracking-tighter opacity-20">
              Seleccioná un libro
            </h2>
          </div>
        ) : (
          <div className="bg-white text-black rounded-2xl overflow-hidden shadow-2xl relative max-h-full flex flex-col">
            <div className="h-28 bg-black relative flex items-end p-6 overflow-hidden flex-none">
              <div className="absolute inset-0 opacity-20">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="diag-libros" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <rect width="1px" height="10" fill="white" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#diag-libros)" />
                </svg>
              </div>
              <div className="absolute top-4 right-6 uppercase italic font-black text-primary text-[10px] border border-primary px-2">
                LIBRO // 0{selected.id}
              </div>
              <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white leading-none relative z-10">
                Ficha de <span className="text-primary tracking-normal">Libro</span>
              </h2>
            </div>

            <div className="p-6 space-y-4 grow overflow-hidden">
              <div className="border-b-2 border-black/10 pb-2">
                <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#999]">Título</span>
                <h3 className="text-2xl font-black uppercase italic tracking-tight">{selected.titulo}</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black text-white p-3 rounded-xl">
                  <span className="text-[8px] font-black uppercase tracking-widest opacity-50">Autor</span>
                  <p className="text-md font-black uppercase italic tracking-tighter text-primary truncate">{selected.autor}</p>
                </div>
                <div className="bg-primary text-white p-3 rounded-xl">
                  <span className="text-[8px] font-black uppercase tracking-widest opacity-80">ISBN</span>
                  <p className="text-md font-black uppercase italic tracking-tighter">{selected.isbn}</p>
                </div>
              </div>

              <div className="bg-gym-gray p-4 rounded-xl text-white flex justify-between items-center">
                <div>
                  <span className="text-[8px] font-black uppercase tracking-[0.2em] opacity-50">Páginas</span>
                  <p className="text-3xl font-black italic tracking-tighter">{selected.paginas}</p>
                </div>
                <div className="text-right">
                  <span className="text-[8px] font-black uppercase tracking-[0.2em] opacity-50">Editorial</span>
                  <p className="text-sm font-black text-yellow-400 italic uppercase">{selected.editorial || 'Sin editorial'}</p>
                </div>
              </div>

              {selected.sinopsis && (
                <div className="bg-black/5 p-4 rounded-xl border border-black/5">
                  <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#999] mb-1 block">Sinopsis</span>
                  <p className="text-xs leading-tight font-medium text-black/60 italic">"{selected.sinopsis}"</p>
                </div>
              )}
            </div>

            <div className="absolute top-2 left-6 opacity-5 font-black italic text-4xl pointer-events-none select-none uppercase">
              LIBROS
            </div>
          </div>
        )}

        <div className="absolute bottom-10 right-10 opacity-5 pointer-events-none select-none">
          <p className="text-[120px] font-black italic uppercase leading-none transform rotate-[-2deg]">LIBROS</p>
        </div>
      </main>
    </div>
  );
};

export default LibrosSection;
