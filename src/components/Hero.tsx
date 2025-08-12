import React from "react";

const Hero: React.FC = () => {
  return (
    <main className="font-body text-slate-800 bg-cream-50">
      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-cream-50">
        <h1 className="text-5xl md:text-6xl font-bold text-terracotta-600 mb-4">
          Sofía & Martín
        </h1>
        <p className="text-xl md:text-2xl text-sage-700 max-w-xl">
          ¡Nos casamos! Acompañanos en esta celebración.
        </p>
      </section>

      {/* Ceremonia */}
      <section className="py-16 flex justify-center">
        <div className="bg-white shadow-xl rounded-3xl p-8 max-w-lg text-center">
          <h2 className="text-3xl font-semibold text-terracotta-600 mb-2">Ceremonia</h2>
          <p className="text-lg">📍 Parroquia San Francisco</p>
          <p className="text-lg mt-1">🕰️ 26 SEP • 18:30 hs</p>
        </div>
      </section>

      {/* Celebración */}
      <section className="py-16 flex justify-center bg-sage-50">
        <div className="bg-white shadow-xl rounded-3xl p-8 max-w-lg text-center">
          <h2 className="text-3xl font-semibold text-sage-600 mb-2">Celebración</h2>
          <p className="text-lg">📍 Estancia Las Magnolias</p>
          <p className="text-lg mt-1">🕰️ 26 SEP • 21:00 hs</p>
        </div>
      </section>

      {/* Regalos */}
      <section className="py-16 flex justify-center">
        <div className="bg-white shadow-lg rounded-2xl p-6 max-w-lg text-center">
          <h3 className="text-2xl font-medium text-slate-700 mb-2">Sobre los regalos</h3>
          <p>
            Tu presencia es nuestro mayor regalo. Si deseas, podés colaborar con nuestro fondo para la luna de miel.
          </p>
          <p className="italic text-sm mt-2 text-slate-500">[Datos bancarios]</p>
        </div>
      </section>

      {/* Confirmación */}
      <section className="py-16 flex justify-center bg-sage-50">
        <div className="bg-white shadow-lg rounded-2xl p-6 max-w-lg text-center">
          <h3 className="text-2xl font-medium text-terracotta-600 mb-4">Confirmar asistencia</h3>
          <p className="text-sm text-slate-600 mb-4">Antes del <strong>20 de agosto</strong></p>
          <form className="space-y-4 text-left">
            <input type="text" placeholder="Nombre" className="w-full border border-gray-300 rounded-md p-2"/>
            <input type="text" placeholder="Intolerancias" className="w-full border border-gray-300 rounded-md p-2"/>
            <textarea placeholder="Mensaje..." className="w-full border border-gray-300 rounded-md p-2"/>
            <button type="submit" className="w-full bg-terracotta-600 text-white py-2 rounded-md hover:bg-terracotta-700 transition">
              Enviar RSVP
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center">
        <p className="text-lg font-semibold text-terracotta-600">Te esperamos con amor 💕</p>
      </footer>
    </main>
  );
};

export default Hero;
