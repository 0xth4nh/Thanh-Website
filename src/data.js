// Everything the page shows lives here.

export const profile = {
  name: "Thanh Trinh",
  // The headline types and deletes through these, in order.
  aliases: ["Thanh Trinh", "Thanh", "0xthanh"],
  handle: "0xthanh",
  tagline: "Just another onchain dev trying to make chains scalable and secure.",
  facts: [
    ["role", "Software Engineer"],
    ["org", "Coinbase · Base"],
    ["edu", "Georgia Tech — CS"],
    ["focus", "Distributed systems · Decentralization · DeFi"],
  ],
};

export const links = [
  { label: "x.com/0xthanh", href: "https://x.com/0xthanh" },
  { label: "github/0xth4nh", href: "https://github.com/0xth4nh" },
  { label: "in/0xthanh", href: "https://linkedin.com/in/0xthanh" },
];

export const email = "me@thanh.sh";

// Newest first. The first entry is the current role and stays "pending".
// logo: file in public/logos/ (no logo -> a letter tile).
export const experience = [
  { hash: "0x8f…a1", date: "2026", company: "Base", logo: "/logos/base_logo.png", role: "Software Engineer III", url: "https://www.base.org/" },
  { hash: "0x3c…7e", date: "2025 – 2026", company: "College.xyz", logo: "/logos/collegexyz_logo.png", role: "Technical Lead", url: "https://college.xyz/" },
  { hash: "0xb2…09", date: "2025 · Summer", company: "Base", logo: "/logos/base_logo.png", role: "Software Engineer Intern", url: "https://www.base.org/" },
  { hash: "0x51…d4", date: "2025 · Spring", company: "Infinifi", logo: "/logos/infinifi_logo.png", role: "Blockchain Dev Intern", url: "https://infinifi.xyz/" },
  { hash: "0x9a…3f", date: "2024 · Fall", company: "Cambrian Network", logo: "/logos/cambrian_logo.jpg", role: "Blockchain Dev Intern", url: "https://www.cambrian.org/" },
  { hash: "0x0d…c8", date: "2024 · Fall", company: "Semiotic Labs", logo: "/logos/semioticlabs_logo.jpg", role: "Blockchain Dev Intern", url: "https://semioticlabs.ai/" },
  { hash: "0x7e…12", date: "2024 · Summer", company: "Revest Finance", logo: "/logos/revest_logo.jpeg", role: "Blockchain Dev Intern", url: "https://revestlabs.com/" },
  { hash: "0x44…b0", date: "2023 · Summer", company: "Revest Finance", logo: "/logos/revest_logo.jpeg", role: "Blockchain Dev Intern", url: "https://revestlabs.com/" },
];
