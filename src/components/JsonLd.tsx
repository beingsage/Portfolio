import {
  SITE_URL,
  NAME,
  NICKNAME,
  ROLE,
  DESCRIPTION,
  SOCIAL_LINKS,
  SITE_PROJECTS,
  SITE_TECHNOLOGIES,
} from "@/lib/site";

interface ImageObjectNode {
  "@type": "ImageObject";
  "@id": string;
  url: string;
  contentUrl: string;
  caption: string;
  representativeOfPage?: boolean;
}

interface CredentialNode {
  "@type": "EducationalOccupationalCredential";
  name: string;
  credentialCategory: string;
  recognizedBy: {
    "@type": "Organization";
    name: string;
  };
  url: string;
}

interface PersonGraphNode {
  "@type": "Person";
  "@id": string;
  name: string;
  alternateName: readonly string[];
  disambiguatingDescription: string;
  url: string;
  image: { "@id": string };
  jobTitle: string;
  description: string;
  hasOccupation: {
    "@type": "Occupation";
    name: string;
    occupationLocation: {
      "@type": "Country";
      name: string;
    };
    skills: string;
  };
  nationality: {
    "@type": "Country";
    name: string;
  };
  homeLocation: {
    "@type": "Place";
    name: string;
  };
  address: {
    "@type": "PostalAddress";
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
  };
  alumniOf: {
    "@type": "CollegeOrUniversity";
    name: string;
  };
  hasCredential: readonly CredentialNode[];
  knowsLanguage: readonly string[];
  identifier: readonly {
    "@type": "PropertyValue";
    propertyID: string;
    value: string;
  }[];
  knowsAbout: readonly string[];
  sameAs: readonly string[];
}

interface SoftwareSourceCodeNode {
  "@type": "SoftwareSourceCode";
  "@id": string;
  name: string;
  description: string;
  url: string;
  codeRepository: string;
  programmingLanguage: string;
  keywords: string;
  image: string;
  author: { "@id": string };
  creator: { "@id": string };
}

interface ItemListGraphNode {
  "@type": "ItemList";
  "@id": string;
  name: string;
  numberOfItems: number;
  itemListElement: readonly {
    "@type": "ListItem";
    position: number;
    item: SoftwareSourceCodeNode;
  }[];
}

interface BreadcrumbListGraphNode {
  "@type": "BreadcrumbList";
  "@id": string;
  itemListElement: readonly {
    "@type": "ListItem";
    position: number;
    name: string;
    item: string;
  }[];
}

interface ProfilePageGraphNode {
  "@type": "ProfilePage";
  "@id": string;
  url: string;
  name: string;
  description: string;
  inLanguage: string;
  dateCreated: string;
  dateModified: string;
  mainEntity: { "@id": string };
  primaryImageOfPage: { "@id": string };
  isPartOf: { "@id": string };
  breadcrumb: { "@id": string };
  about: { "@id": string };
}

interface WebSiteGraphNode {
  "@type": "WebSite";
  "@id": string;
  url: string;
  name: string;
  description: string;
  inLanguage: string;
  publisher: { "@id": string };
  copyrightHolder: { "@id": string };
}

interface StructuredDataGraph {
  "@context": "https://schema.org";
  "@graph": [
    ImageObjectNode,
    ImageObjectNode,
    PersonGraphNode,
    ItemListGraphNode,
    BreadcrumbListGraphNode,
    ProfilePageGraphNode,
    WebSiteGraphNode,
  ];
}

const PROJECT_MEDIA_MAP: Record<string, { image: string; languages: string }> = {
  OneAI: {
    image: `${SITE_URL}/project-previews/oneai.svg`,
    languages: "Python, TypeScript",
  },
  Kendra: {
    image: `${SITE_URL}/project-previews/kendra.svg`,
    languages: "Python, FastAPI",
  },
  Codex: {
    image: `${SITE_URL}/project-previews/codex.svg`,
    languages: "TypeScript, Python",
  },
};

/**
 * Builds the Schema.org @graph typed structure for Person, ProfilePage, Projects ItemList, and WebSite.
 * Email is strictly excluded per privacy guidelines.
 */
export function buildStructuredData(): StructuredDataGraph {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const pageId = `${SITE_URL}/#webpage`;
  const imageId = `${SITE_URL}/#primaryimage`;
  const editorialImageId = `${SITE_URL}/#editorialimage`;
  const projectsListId = `${SITE_URL}/#projects`;
  const breadcrumbId = `${SITE_URL}/#breadcrumb`;

  const primaryImage: ImageObjectNode = {
    "@type": "ImageObject",
    "@id": imageId,
    url: `${SITE_URL}/images/sujal-portrait.jpg`,
    contentUrl: `${SITE_URL}/images/sujal-portrait.jpg`,
    caption: `${NAME} - ${ROLE}`,
    representativeOfPage: true,
  };

  const editorialImage: ImageObjectNode = {
    "@type": "ImageObject",
    "@id": editorialImageId,
    url: `${SITE_URL}/images/sujal-portrait.jpg`,
    contentUrl: `${SITE_URL}/images/sujal-portrait.jpg`,
    caption: `${NAME} Editorial Portrait`,
  };

  const projectItems = SITE_PROJECTS.map((project, index) => {
    const media = PROJECT_MEDIA_MAP[project.title];
    return {
      "@type": "ListItem" as const,
      position: index + 1,
      item: {
        "@type": "SoftwareSourceCode" as const,
        "@id": `${SITE_URL}/#project-${index + 1}`,
        name: project.title,
        description: project.description,
        url: project.live || project.github,
        codeRepository: project.github,
        programmingLanguage: media?.languages || "Python, TypeScript",
        keywords: project.tag,
        image: media?.image || `${SITE_URL}/images/sujal-portrait.jpg`,
        author: { "@id": personId },
        creator: { "@id": personId },
      },
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      primaryImage,
      editorialImage,
      {
        "@type": "Person",
        "@id": personId,
        name: NAME,
        alternateName: [NICKNAME],
        disambiguatingDescription: DESCRIPTION,
        url: SITE_URL,
        image: { "@id": imageId },
        jobTitle: ROLE,
        description: DESCRIPTION,
        hasOccupation: {
          "@type": "Occupation",
          name: ROLE,
          occupationLocation: {
            "@type": "Country",
            name: "India",
          },
          skills: SITE_TECHNOLOGIES.join(", "),
        },
        nationality: {
          "@type": "Country",
          name: "India",
        },
        homeLocation: {
          "@type": "Place",
          name: "Noida, Uttar Pradesh, India",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Noida",
          addressRegion: "Uttar Pradesh",
          addressCountry: "India",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Amity University, Delhi",
        },
        hasCredential: [],
        knowsLanguage: ["English", "Hindi"],
        identifier: [],
        knowsAbout: SITE_TECHNOLOGIES,
        sameAs: Object.values(SOCIAL_LINKS).filter(Boolean),
      },
      {
        "@type": "ItemList",
        "@id": projectsListId,
        name: `Featured AI/ML & Full-Stack Projects by ${NAME}`,
        numberOfItems: projectItems.length,
        itemListElement: projectItems,
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: NAME,
            item: SITE_URL,
          },
        ],
      },
      {
        "@type": "ProfilePage",
        "@id": pageId,
        url: SITE_URL,
        name: `${NAME} | ${ROLE}`,
        description: DESCRIPTION,
        inLanguage: "en-IN",
        dateCreated: "2024-01-01T00:00:00+05:30",
        dateModified: new Date().toISOString(),
        mainEntity: { "@id": personId },
        primaryImageOfPage: { "@id": imageId },
        isPartOf: { "@id": websiteId },
        breadcrumb: { "@id": breadcrumbId },
        about: { "@id": projectsListId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: `${NAME} Portfolio`,
        description: DESCRIPTION,
        inLanguage: "en-IN",
        publisher: { "@id": personId },
        copyrightHolder: { "@id": personId },
      },
    ],
  };
}

/**
 * Server Component rendering structured data script in <head> or <body>.
 * Escapes '<' as '\u003c' to prevent script injection / XSS vulnerabilities.
 */
export default function JsonLd() {
  const data = buildStructuredData();
  const jsonString = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonString }}
    />
  );
}
