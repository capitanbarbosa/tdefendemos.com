import React from "react";

interface TeamMemberProps {
  name: string;
  image: string;
  role?: string;
  description?: string;
}

const TeamMember: React.FC<TeamMemberProps> = ({
  name,
  image,
  role,
  description,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="aspect-w-3 aspect-h-4">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{name}</h3>
        {role && <p className="text-gray-600 mb-4">{role}</p>}
        {description && <p className="text-gray-500 text-sm">{description}</p>}
      </div>
    </div>
  );
};

const Team: React.FC = () => {
  const teamMembers = [
    {
      name: "Dr. Alfonso Montes Camelo",
      image: "/images/team/alfonso-montes.jpg",
      role: "Socio Fundador",
    },
    {
      name: "Dr. Oswaldo Enrique Ortiz Colón",
      image: "/images/team/oswaldo-ortiz.jpg",
      role: "Socio",
    },
    {
      name: "Andrés Felipe Soto Barrios",
      image: "/images/team/andres-soto.jpg",
      role: "Abogado Senior",
    },
    {
      name: "Elina Marcela Meriño Ortega",
      image: "/images/team/elina-merino.jpg",
      role: "Abogada",
    },
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">NUESTRO EQUIPO</h1>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Contamos con un equipo de profesionales altamente calificados y
            comprometidos con la excelencia en el servicio legal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <TeamMember
              key={index}
              name={member.name}
              image={member.image}
              role={member.role}
            />
          ))}
        </div>

        <div className="mt-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-center">
              Nuestra Experiencia
            </h2>
            <p className="text-gray-600 text-center max-w-3xl mx-auto">
              Nuestro equipo combina años de experiencia en diferentes áreas del
              derecho, permitiéndonos ofrecer un servicio integral y
              especializado a nuestros clientes. Cada miembro aporta su
              experiencia única y conocimientos específicos para garantizar los
              mejores resultados en cada caso.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
