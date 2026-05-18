export default function ChajariEventos() {
  const eventos = [
    {
      id: 1,
      nombre: "Festival Gastronómico del Citrus",
      fecha: "2026-05-23",
      inicio: "12:00",
      fin: "23:00",
      costo: "$3500",
      ubicacion: "Parque Termal Chajarí",
      categoria: "Gastronomía",
    },
    {
      id: 2,
      nombre: "Show en Vivo",
      fecha: "2026-05-24",
      inicio: "21:00",
      fin: "02:00",
      costo: "$5000",
      ubicacion: "Club Santa Rosa",
      categoria: "Música",
    },
    {
      id: 3,
      nombre: "Torneo de Pádel",
      fecha: "2026-05-25",
      inicio: "09:00",
      fin: "18:00",
      costo: "$2500",
      ubicacion: "Complejo Arena Pádel",
      categoria: "Deportes",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-lime-50 to-amber-50 text-gray-800">
      <header className="bg-gradient-to-r from-emerald-700 to-green-600 text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold">Chajarí Eventos</h1>
            <p className="text-emerald-100 mt-1">
              Viví la naturaleza y la cultura de Chajarí, Entre Ríos.
            </p>
          </div>

          <div className="flex gap-3">
            <button className="bg-white text-emerald-700 font-semibold px-5 py-2 rounded-2xl">
              Iniciar Sesión
            </button>
            <button className="bg-amber-300 text-gray-900 font-semibold px-5 py-2 rounded-2xl">
              Registrarse
            </button>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-3xl shadow-xl p-8 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-5xl font-bold leading-tight text-emerald-800">
              La agenda natural y cultural de Chajarí
            </h2>

            <p className="mt-5 text-lg text-gray-600">
              Descubrí eventos, gastronomía, música y actividades para toda la familia.
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">
              <button className="bg-emerald-700 text-white px-6 py-3 rounded-2xl font-semibold">
                Ver Eventos
              </button>

              <button className="bg-amber-300 text-gray-900 px-6 py-3 rounded-2xl font-semibold">
                Crear Evento
              </button>
            </div>
          </div>

          <div className="bg-emerald-100 rounded-3xl p-6 shadow-inner">
            <h3 className="text-2xl font-bold text-emerald-800 mb-4">
              Próximos eventos
            </h3>

            <div className="space-y-4">
              {eventos.map((evento) => (
                <div
                  key={evento.id}
                  className="bg-white rounded-2xl p-4 shadow-md border border-emerald-100"
                >
                  <h4 className="text-xl font-bold text-emerald-700">
                    {evento.nombre}
                  </h4>

                  <div className="mt-2 text-gray-600 space-y-1">
                    <p>📅 {evento.fecha}</p>
                    <p>⏰ {evento.inicio} - {evento.fin}</p>
                    <p>📍 {evento.ubicacion}</p>
                    <p>💵 {evento.costo}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-emerald-100">
            <div className="p-6 border-b border-emerald-100">
              <h2 className="text-3xl font-bold text-emerald-800">
                Mapa interactivo
              </h2>

              <p className="text-gray-600 mt-2">
                Visualizá los eventos más importantes de la ciudad.
              </p>
            </div>

            <div className="h-[400px] bg-gradient-to-br from-emerald-300 via-green-200 to-lime-100 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-20">
                🌳
              </div>

              <div className="bg-white/90 px-6 py-4 rounded-2xl shadow-lg text-center z-10">
                <h3 className="text-2xl font-bold text-emerald-700">
                  📍 Chajarí en Vivo
                </h3>

                <p className="text-gray-600 mt-2">
                  Integración lista para Google Maps.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-gradient-to-br from-emerald-600 to-green-500 text-white rounded-3xl shadow-xl p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold">Clima en vivo</h2>
                  <p className="mt-2 text-emerald-100">
                    Ideal para actividades al aire libre.
                  </p>
                </div>

                <div className="text-6xl">☀️</div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                <div className="bg-white/10 rounded-2xl p-4">
                  <p className="text-3xl font-bold">24°</p>
                  <p className="text-sm">Temperatura</p>
                </div>

                <div className="bg-white/10 rounded-2xl p-4">
                  <p className="text-3xl font-bold">71%</p>
                  <p className="text-sm">Humedad</p>
                </div>

                <div className="bg-white/10 rounded-2xl p-4">
                  <p className="text-3xl font-bold">12km/h</p>
                  <p className="text-sm">Viento</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 border border-amber-100">
              <h2 className="text-3xl font-bold text-amber-700 mb-6">
                Gastronomía Local
              </h2>

              <div className="space-y-4">
                <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100">
                  <h3 className="text-xl font-bold text-gray-800">
                    Sabores del Litoral 🍊
                  </h3>

                  <p className="text-gray-600 mt-2">
                    Cocina regional, pescados y platos típicos.
                  </p>
                </div>

                <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100">
                  <h3 className="text-xl font-bold text-gray-800">
                    Patio Cervecero 🍻
                  </h3>

                  <p className="text-gray-600 mt-2">
                    Food trucks, cerveza artesanal y música en vivo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-10 text-center">
          <h2 className="text-4xl font-bold text-emerald-800">
            Atracciones Turísticas
          </h2>
          <p className="text-gray-600 mt-3 max-w-3xl mx-auto">
            Descubrí los lugares más visitados y experiencias imperdibles de Chajarí y la región.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-emerald-100 hover:scale-[1.02] transition">
            <div className="h-48 bg-gradient-to-br from-emerald-400 to-green-300 flex items-center justify-center text-7xl">
              ♨️
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-bold text-emerald-700">
                Termas de Chajarí
              </h3>

              <p className="text-gray-600 mt-3">
                Relax, naturaleza y piscinas termales en uno de los principales atractivos turísticos de Entre Ríos.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-amber-100 hover:scale-[1.02] transition">
            <div className="h-48 bg-gradient-to-br from-amber-300 to-yellow-200 flex items-center justify-center text-7xl">
              🎬
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-bold text-amber-700">
                Cine Gran Libertad
              </h3>

              <p className="text-gray-600 mt-3">
                Cartelera actualizada, funciones familiares y estrenos para disfrutar durante todo el año.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-blue-100 hover:scale-[1.02] transition">
            <div className="h-48 bg-gradient-to-br from-blue-300 to-cyan-200 flex items-center justify-center text-7xl">
              🏕️
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-bold text-blue-700">
                Camping Santa Ana
              </h3>

              <p className="text-gray-600 mt-3">
                Playas, naturaleza y actividades recreativas a pocos minutos de Chajarí.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-purple-100 hover:scale-[1.02] transition">
            <div className="h-48 bg-gradient-to-br from-purple-300 to-fuchsia-200 flex items-center justify-center text-7xl">
              🏛️
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-bold text-purple-700">
                Museos y Cultura
              </h3>

              <p className="text-gray-600 mt-3">
                Espacios históricos y culturales para conocer la identidad y tradiciones de la región.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-8">
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-emerald-100">
          <h2 className="text-3xl font-bold text-emerald-800 mb-6">
            Sistema de aprobación de eventos
          </h2>

          <div className="border border-gray-200 rounded-2xl p-5 flex flex-col md:flex-row justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                Festival de Música Tropical
              </h3>

              <p className="text-gray-600 mt-2">
                📍 Club Santa Rosa • 📅 25/05/2026 • ⏰ 22:00 hs
              </p>
            </div>

            <div className="flex gap-3">
              <button className="bg-emerald-600 text-white px-5 py-2 rounded-xl">
                Aprobar
              </button>

              <button className="bg-red-500 text-white px-5 py-2 rounded-xl">
                Rechazar
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-emerald-700 to-green-600 py-16 mt-16">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-emerald-800">
              Publicá tu evento
            </h2>

            <p className="text-gray-600 mt-3">
              Cualquier usuario registrado puede cargar un evento.
            </p>
          </div>

          <form className="grid md:grid-cols-2 gap-6">
            <input type="text" placeholder="Nombre del evento" className="border border-gray-300 rounded-2xl px-4 py-3 md:col-span-2" />
            <input type="date" className="border border-gray-300 rounded-2xl px-4 py-3" />
            <select className="border border-gray-300 rounded-2xl px-4 py-3">
              <option>Categoría</option>
              <option>Cultural</option>
              <option>Gastronomía</option>
              <option>Música</option>
            </select>
            <input type="time" className="border border-gray-300 rounded-2xl px-4 py-3" />
            <input type="time" className="border border-gray-300 rounded-2xl px-4 py-3" />
            <input type="text" placeholder="Costo" className="border border-gray-300 rounded-2xl px-4 py-3" />
            <input type="text" placeholder="Ubicación" className="border border-gray-300 rounded-2xl px-4 py-3" />
            <textarea rows="5" placeholder="Descripción" className="border border-gray-300 rounded-2xl px-4 py-3 md:col-span-2"></textarea>

            <button className="bg-amber-300 text-gray-900 px-10 py-4 rounded-2xl font-bold text-lg md:col-span-2">
              Publicar Evento
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
