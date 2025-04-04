import React from "react";

interface BlogPostProps {
  title: string;
  image: string;
  date: string;
  description: string;
}

const BlogPost: React.FC<BlogPostProps> = ({
  title,
  image,
  date,
  description,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="aspect-w-16 aspect-h-9">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="p-6">
        <div className="text-sm text-gray-500 mb-2">{date}</div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
};

const Blog: React.FC = () => {
  const blogPosts = [
    {
      title: "Actualización en Derecho Constitucional",
      image: "/images/blog/blog1.jpg",
      date: "2024-03-15",
      description:
        "Análisis de las últimas decisiones de la Corte Constitucional y su impacto en la práctica jurídica.",
    },
    {
      title: "Derechos Humanos en Colombia",
      image: "/images/blog/blog2.jpg",
      date: "2024-03-10",
      description:
        "Perspectivas y desafíos en la protección de los derechos humanos en el contexto colombiano.",
    },
    {
      title: "Reformas al Sistema Penal",
      image: "/images/blog/blog3.jpg",
      date: "2024-03-05",
      description:
        "Análisis de las recientes reformas al sistema penal y sus implicaciones prácticas.",
    },
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">BLOG</h1>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Manténgase actualizado con nuestros últimos artículos y análisis
            sobre temas legales relevantes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <BlogPost
              key={index}
              title={post.title}
              image={post.image}
              date={new Date(post.date).toLocaleDateString("es-CO", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
              description={post.description}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="btn btn-primary">Cargar más artículos</button>
        </div>
      </div>
    </div>
  );
};

export default Blog;
