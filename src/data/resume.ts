export interface ResumeExperience {
  organization: string;
  location: string;
  roleEn: string;
  roleId: string;
  periodEn: string;
  periodId: string;
  highlightsEn: string[];
  highlightsId: string[];
  technologies: string[];
}

export interface ResumeEducation {
  institution: string;
  location: string;
  degreeEn: string;
  degreeId: string;
  gpa: string;
  periodEn: string;
  periodId: string;
}

export interface ResumeAchievement {
  year: string;
  titleEn: string;
  titleId: string;
  descriptionEn: string;
  descriptionId: string;
  projectSlug?: string;
}

export const resumeData = {
  summaryEn:
    "Informatics Engineering student specializing in full-stack web development (MERN, Next.js) and AI/IoT integration. Experienced in leading cross-functional teams to build data-driven applications, analytics dashboards, and end-to-end digital systems.",
  summaryId:
    "Mahasiswa Teknik Informatika yang berfokus pada pengembangan web full-stack (MERN, Next.js) serta integrasi AI dan IoT. Berpengalaman memimpin tim lintas fungsi dalam membangun aplikasi berbasis data, dashboard analitik, dan sistem digital end-to-end.",

  experiences: [
    {
      organization: "Karla Bionics",
      location: "Bandung, Indonesia",
      roleEn: "Software Engineer Intern",
      roleId: "Software Engineer Intern",
      periodEn: "Jun 2026 – Aug 2026",
      periodId: "Jun 2026 – Agu 2026",
      highlightsEn: [
        "Led the end-to-end development of an internal candidate interview and data extraction dashboard using Next.js (React), TypeScript, and PostgreSQL, alongside engineering comprehensive system architectures and user flows.",
        "Designed and deployed secure user authentication infrastructures, role-based access control, and deployment workflows via Git.",
      ],
      highlightsId: [
        "Memimpin pengembangan end-to-end dashboard internal wawancara dan ekstraksi data kandidat menggunakan Next.js (React), TypeScript, dan PostgreSQL, sekaligus merancang arsitektur sistem dan alur pengguna.",
        "Merancang dan menerapkan infrastruktur autentikasi yang aman, role-based access control (RBAC), serta alur deployment berbasis Git.",
      ],
      technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "RBAC", "Git"],
    },
    {
      organization: "PT Anugerah Indotirta Raharja",
      location: "Palembang, Indonesia",
      roleEn: "Software Engineer Intern",
      roleId: "Software Engineer Intern",
      periodEn: "Apr 2026 – Jun 2026",
      periodId: "Apr 2026 – Jun 2026",
      highlightsEn: [
        "Led a 3-developer Agile team to build a wholesale sales and receivable web system using Next.js, TypeScript, and Prisma ORM, reliably managing 100+ daily transactions.",
        "Developed 10+ core full-stack features with JWT/REST APIs, streamlining daily workflows with a scalable system architecture.",
      ],
      highlightsId: [
        "Memimpin tim Agile beranggotakan 3 developer untuk membangun sistem web penjualan grosir dan piutang menggunakan Next.js, TypeScript, dan Prisma ORM yang menangani 100+ transaksi harian secara andal.",
        "Mengembangkan 10+ fitur inti full-stack dengan JWT/REST API untuk menyederhanakan alur operasional harian dengan arsitektur yang skalabel.",
      ],
      technologies: ["Next.js", "TypeScript", "Prisma", "JWT", "REST API"],
    },
    {
      organization: "DBS Foundation Coding Camp",
      location: "Bandung, Indonesia",
      roleEn: "AI Engineer Trainee",
      roleId: "AI Engineer Trainee",
      periodEn: "Feb 2026 – Jul 2026",
      periodId: "Feb 2026 – Jul 2026",
      highlightsEn: [
        "Implemented machine learning models, deep learning pipelines, and data processing architectures using Python and Git-based collaborative workflows to solve real-world health prediction problems.",
      ],
      highlightsId: [
        "Mengimplementasikan model machine learning, pipeline deep learning, dan arsitektur pemrosesan data menggunakan Python serta alur kolaborasi Git untuk menyelesaikan permasalahan prediksi kesehatan nyata.",
      ],
      technologies: ["Python", "Machine Learning", "Deep Learning", "Git"],
    },
    {
      organization: "KMK ITERA",
      location: "South Lampung, Indonesia",
      roleEn: "Head of Technology Implementation",
      roleId: "Head of Technology Implementation",
      periodEn: "Mar 2025 – Present",
      periodId: "Mar 2025 – Sekarang",
      highlightsEn: [
        "Managing the full-stack development and maintenance of the organization's web platform built with Next.js (React), TypeScript, and Tailwind CSS.",
        "Integrating Firebase services and REST APIs to automate dynamic content management and streamline deployment pipelines.",
      ],
      highlightsId: [
        "Mengelola pengembangan full-stack dan pemeliharaan platform web organisasi berbasis Next.js (React), TypeScript, dan Tailwind CSS.",
        "Mengintegrasikan layanan Firebase dan REST API untuk mengotomatisasi manajemen konten dinamis dan mempercepat alur deployment.",
      ],
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase", "REST API"],
    },
    {
      organization: "HMIF ITERA",
      location: "South Lampung, Indonesia",
      roleEn: "Technopreneur Expert Staff",
      roleId: "Staf Ahli Technopreneur",
      periodEn: "Mar 2025 – Present",
      periodId: "Mar 2025 – Sekarang",
      highlightsEn: [
        "Developed 2 customized full-stack web solutions (MERN Stack, CodeIgniter) for internal operations and 2 external clients.",
        "Managed end-to-end software development lifecycles from UI/UX design and Git/GitHub version control to production server deployment (VPS/cPanel).",
      ],
      highlightsId: [
        "Mengembangkan 2 solusi web full-stack kustom (MERN Stack, CodeIgniter) untuk kebutuhan operasional internal dan 2 klien eksternal.",
        "Mengelola siklus hidup pengembangan perangkat lunak secara menyeluruh mulai dari desain UI/UX, version control Git/GitHub, hingga deployment server produksi (VPS/cPanel).",
      ],
      technologies: ["MERN Stack", "CodeIgniter", "UI/UX", "VPS", "cPanel", "Git"],
    },
    {
      organization: "ITERA Thematic KKN",
      location: "South Lampung, Indonesia",
      roleEn: "Project Manager & Lead Developer",
      roleId: "Project Manager & Lead Developer",
      periodEn: "Jan 2026 – Feb 2026",
      periodId: "Jan 2026 – Feb 2026",
      highlightsEn: [
        "Led a 27-member cross-functional team to develop an IoT Smart Water Monitoring System using ESP32, Next.js, and PostgreSQL.",
        "Built a WhatsApp Bot for remote water pump control and real-time aquaculture monitoring.",
        'Developed "EduCorner: SahabatMimpi", an AI-assisted career discovery platform serving 100+ students using Next.js and Groq AI.',
      ],
      highlightsId: [
        "Memimpin tim lintas fungsi beranggotakan 27 orang untuk mengembangkan IoT Smart Water Monitoring System menggunakan ESP32, Next.js, dan PostgreSQL.",
        "Membangun WhatsApp Bot untuk kontrol pompa air jarak jauh dan pemantauan budidaya perairan secara real-time.",
        'Mengembangkan "EduCorner: SahabatMimpi", platform eksplorasi karier berbantuan AI yang melayani 100+ siswa menggunakan Next.js dan Groq AI.',
      ],
      technologies: ["ESP32", "Next.js", "PostgreSQL", "Groq AI", "WhatsApp Bot"],
    },
    {
      organization: "Kabinet KM ITERA",
      location: "South Lampung, Indonesia",
      roleEn: "Information Technology Ministry Expert Staff",
      roleId: "Staf Ahli Kementerian Teknologi Informasi",
      periodEn: "Mar 2025 – Dec 2025",
      periodId: "Mar 2025 – Des 2025",
      highlightsEn: [
        "Designed intuitive UI/UX layouts and collaborated with developers for seamless frontend integration.",
        "Presented website features and workflows directly to stakeholders to ensure alignment with user requirements.",
      ],
      highlightsId: [
        "Merancang antarmuka UI/UX yang intuitif dan berkolaborasi dengan developer untuk integrasi frontend yang mulus.",
        "Mempresentasikan fitur dan alur kerja website langsung kepada pemangku kepentingan agar selaras dengan kebutuhan pengguna.",
      ],
      technologies: ["Figma", "UI/UX Design", "Frontend Collaboration"],
    },
  ] satisfies ResumeExperience[],

  education: [
    {
      institution: "Institut Teknologi Sumatera (ITERA)",
      location: "South Lampung, Indonesia",
      degreeEn: "Bachelor of Informatics Engineering",
      degreeId: "S1 Teknik Informatika",
      gpa: "3.42 / 4.00",
      periodEn: "Aug 2023 – Aug 2027 (Expected)",
      periodId: "Agu 2023 – Agu 2027 (Perkiraan)",
    },
  ] satisfies ResumeEducation[],

  achievements: [
    {
      year: "2026",
      titleEn: "Top 15 of 469 Capstone Projects — DBS Foundation Coding Camp 2026",
      titleId: "Top 15 dari 469 Proyek Capstone — DBS Foundation Coding Camp 2026",
      descriptionEn:
        'Built "Healo," a deep learning-based employee health risk prediction and smart lifestyle assistant.',
      descriptionId:
        'Membangun "Healo", asisten gaya hidup pintar dan prediksi risiko kesehatan berbasis deep learning.',
      projectSlug: "healo-ai-health-risk-smart-lifestyle-assistant",
    },
  ] satisfies ResumeAchievement[],

  hardSkills: [
    "TypeScript",
    "JavaScript",
    "Python",
    "PHP",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "Tailwind CSS",
    "PostgreSQL",
    "MongoDB",
    "Prisma",
    "Docker",
    "Linux/Unix CLI",
    "VPS & SSH",
    "Git & GitHub",
    "Azure",
    "cPanel",
    "REST API",
    "ESP32",
    "Machine Learning",
  ],
};
