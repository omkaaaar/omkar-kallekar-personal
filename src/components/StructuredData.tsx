import { personalDetails, projectsData } from "@/data/portfolioData";

const BASE_URL = "https://omkar-kallekar.vercel.app";

export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        url: `${BASE_URL}/`,
        name: "Omkar Kallekar Portfolio",
        description:
          "Software engineering portfolio of Omkar Kallekar, React.js, TypeScript, and Full-Stack Developer in Bengaluru, India.",
        inLanguage: "en-IN",
        author: {
          "@id": `${BASE_URL}/#person`,
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${BASE_URL}/#profilepage`,
        url: `${BASE_URL}/`,
        name: "Omkar Kallekar | React.js, TypeScript & Full-Stack Software Engineer",
        isPartOf: {
          "@id": `${BASE_URL}/#website`,
        },
        mainEntity: {
          "@id": `${BASE_URL}/#person`,
        },
        dateModified: "2026-12-08",
      },
      {
        "@type": "Person",
        "@id": `${BASE_URL}/#person`,
        name: personalDetails.name,
        givenName: "Omkar",
        familyName: "Kallekar",
        url: `${BASE_URL}/`,
        image: `${BASE_URL}/images/profile-img.jpg`,
        email: `mailto:${personalDetails.email}`,
        jobTitle: "Associate Software Engineer",
        description:
          "Associate Software Engineer with 2 years of experience building scalable frontend and full-stack web applications using React.js, TypeScript, JavaScript, Node.js, and Express.js in Bengaluru, India.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        worksFor: {
          "@type": "Organization",
          name: "Accenture India",
        },
        knowsAbout: [
          "React.js",
          "TypeScript",
          "JavaScript",
          "Node.js",
          "Express.js",
          "REST APIs",
          "HTML5",
          "CSS3",
          "Tailwind CSS",
          "MongoDB",
          "MySQL",
          "Next.js",
          "Google Cloud Run",
          "Firestore",
          "Git",
          "GitHub",
          "Responsive Web Design",
          "API Integration",
        ],
        sameAs: [
          personalDetails.socialLinks.github,
          personalDetails.socialLinks.linkedin,
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${BASE_URL}/#projects`,
        name: "Featured Software Engineering Projects",
        itemListElement: projectsData.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.summary,
            creator: {
              "@id": `${BASE_URL}/#person`,
            },
            keywords: project.stack.join(", "),
            ...(project.liveUrl ? { url: project.liveUrl } : {}),
            ...(project.repoUrl ? { sameAs: project.repoUrl } : {}),
            ...(project.image ? { image: `${BASE_URL}${project.image}` } : {}),
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

