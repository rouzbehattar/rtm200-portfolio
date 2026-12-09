
export default function PersonSchema() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rouzbeh Attar Madraki",
    alternateName: "Rouzbeh Attar",
    url: "https://rouzbehattar.vercel.app/",
    jobTitle: "Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer specializing in Next.js, React, Laravel, PHP, and MySQL.",
    knowsAbout: [
      "Next.js",
      "React",
      "Laravel",
      "PHP",
      "MySQL",
      "REST APIs",
      "Full-Stack Development",
    ],
    sameAs: [
      "https://www.linkedin.com/in/rouzbeh-attar-madraki/",
      "https://github.com/rouzbehattar",
      "https://medium.com/@rouzbehattar",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, "\\u003c"),
      }}
    />
  );
}
