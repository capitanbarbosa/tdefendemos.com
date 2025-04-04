import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="h-screen flex items-center justify-center text-white bg-cover bg-center relative"
        style={{
          backgroundImage: "url('/images/homepage/hero-bg.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="text-center space-y-6 z-10">
          <h1 className="text-5xl md:text-6xl font-bold">
            DEFENDEMOS DERECHOS
          </h1>
          <h2 className="text-2xl md:text-3xl">&</h2>
          <h2 className="text-2xl md:text-3xl">PROCLAMAMOS JUSTICIA</h2>
          <p className="text-xl">Optimizamos tu acceso a la justicia</p>
          <div className="mt-8">
            <Link
              to="/contacto"
              className="px-8 py-3 rounded-full bg-black text-white hover:bg-gray-800 text-lg"
            >
              CONSULTA GRATIS
            </Link>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-center">
            <img
              src="/images/homepage/team-pic.png"
              alt="Nuestro Equipo"
              className="w-full max-w-4xl"
            />
          </div>
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Suscríbete para recibir noticias por email
            </p>
            <button className="mt-2 px-6 py-2 bg-blue-900 text-white rounded">
              SUSCRIBIR
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-8">Nuestros Servicios</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 shadow-md">
              <h3 className="text-xl font-bold mb-4">Asuntos legales</h3>
              <div className="flex justify-center mb-6">
                <img
                  src="/images/homepage/asuntos-legales.png"
                  alt="Asuntos Legales"
                  className="max-w-full h-auto"
                />
              </div>
              <div className="grid grid-cols-3 gap-6 mt-8">
                <div className="flex flex-col items-center">
                  <img
                    src="/images/homepage/icons/scales.png"
                    alt="Procesos Penales"
                    className="w-16 h-16 mb-2"
                  />
                  <p className="text-sm text-center">Procesos Penales</p>
                </div>
                <div className="flex flex-col items-center">
                  <img
                    src="/images/homepage/icons/briefcase.png"
                    alt="Reclamos ante aseguradoras"
                    className="w-16 h-16 mb-2"
                  />
                  <p className="text-sm text-center">
                    Reclamos ante aseguradoras
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <img
                    src="/images/homepage/icons/people.png"
                    alt="Sistema interame de Derechos Hu"
                    className="w-16 h-16 mb-2"
                  />
                  <p className="text-sm text-center">
                    Sistema interame de Derechos Hu
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <img
                    src="/images/homepage/icons/bank.png"
                    alt="Indemnizaciones de perjuicios"
                    className="w-16 h-16 mb-2"
                  />
                  <p className="text-sm text-center">
                    Indemnizaciones de perjuicios
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <img
                    src="/images/homepage/icons/handshake.png"
                    alt="Derecho Disciplinario"
                    className="w-16 h-16 mb-2"
                  />
                  <p className="text-sm text-center">Derecho Disciplinario</p>
                </div>
                <div className="flex flex-col items-center">
                  <img
                    src="/images/homepage/icons/search.png"
                    alt="Procedimientos ante la DIAN"
                    className="w-16 h-16 mb-2"
                  />
                  <p className="text-sm text-center">
                    Procedimientos ante la DIAN
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <img
                    src="/images/homepage/icons/document.png"
                    alt="Contratos"
                    className="w-16 h-16 mb-2"
                  />
                  <p className="text-sm text-center">Contratos</p>
                </div>
                <div className="flex flex-col items-center">
                  <img
                    src="/images/homepage/icons/gavel.png"
                    alt="Procesos Judiciales"
                    className="w-16 h-16 mb-2"
                  />
                  <p className="text-sm text-center">Procesos Judiciales</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 shadow-md">
              <h3 className="text-xl font-bold mb-4">Consultoría</h3>
              <ul className="space-y-4 mt-8">
                <li className="border-b pb-2">Minería</li>
                <li className="border-b pb-2">Logrip</li>
                <li className="border-b pb-2">Crear Empresa</li>
              </ul>
              <div className="mt-8">
                <Link
                  to="/contacto"
                  className="px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 inline-block"
                >
                  Haz una Reserva
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-600">
              Suscríbete para recibir noticias por email
            </p>
            <button className="mt-2 px-6 py-2 bg-blue-900 text-white rounded">
              SUSCRIBIR
            </button>
          </div>
        </div>
      </section>

      {/* Allies Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">NUESTROS ALIADOS</h2>
            <p className="text-gray-600 mt-4">coming soon...</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
