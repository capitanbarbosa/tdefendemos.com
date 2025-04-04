import React from "react";

interface PublicationProps {
  title: string;
  authors: string[];
  image: string;
  description: string;
}

const Publication: React.FC<PublicationProps> = ({
  title,
  authors,
  image,
  description,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row">
      <div className="md:w-1/3">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="p-6 md:w-2/3">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{authors.join(" & ")}</p>
        <p className="text-gray-500">{description}</p>
      </div>
    </div>
  );
};

const Publications: React.FC = () => {
  const publications = [
    {
      title: "Delitos Sexuales, Tipicidad e Imputación",
      authors: ["Dr. Alfonso Montes Camelo", "Dr. Andrés F. Soto Barrios"],
      image: "/images/publications/pub1.jpg",
      description: "Objetiva",
    },
    {
      title:
        "Conductas Punibles contra la Vida y la Integridad Personal: Últimas Jurisprudencias de las Cortes Constitucional y Suprema de Justicia",
      authors: ["Dr. Alfonso Montes Camelo"],
      image: "/images/publications/pub2.jpg",
      description: "",
    },
    {
      title: "La no Adecuación Típica del Punible de Desaparición Forzada",
      authors: ["Dr. Alfonso Montes Camelo"],
      image: "/images/publications/pub3.jpg",
      description: "",
    },
    {
      title:
        "Las Garantías Judiciales y los Derechos Políticos en el Proceso Disciplinario",
      authors: [
        "Dr. Andrés F. Soto Barrios",
        "Dr. Diego Cardona Arbeláez",
        "Alcides Peña Sánchez",
      ],
      image: "/images/publications/pub4.jpg",
      description: "Colombiano contra Funcionarios de Elección Popular",
    },
    {
      title:
        "Excepción de Inconvencionalidad en las Actuaciones Públicas del Estado Colombiano",
      authors: [
        "Dr. Andrés F. Soto Barrios",
        "Dr. Alfonso Montes Camelo",
        "Dra. Elina M. Meriño Ortega",
        "Dr. Armando Noriega Ruiz",
      ],
      image: "/images/pub4.jpg",
      description: "",
    },
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">PUBLICACIONES</h1>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Nuestro compromiso con la excelencia académica y la investigación
            jurídica se refleja en nuestras publicaciones.
          </p>
        </div>

        <div className="space-y-8">
          {publications.map((pub, index) => (
            <Publication
              key={index}
              title={pub.title}
              authors={pub.authors}
              image={pub.image}
              description={pub.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Publications;
