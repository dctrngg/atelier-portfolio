/**
 * ============================================================================
 * PORTFOLIO & CV CÁ NHÂN — NGUYỄN ĐỨC TRUNG (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Dữ liệu được đồng bộ từ CV gốc (public/media/cv.pdf) + bổ sung song ngữ VI/EN.
 * - Ảnh chân dung: public/media/avatar.png
 * - File CV PDF tải về: public/media/cv.pdf
 * ============================================================================
 */

export function t(value, lang = 'vi') {
  if (value == null) return '';
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  return value[lang] ?? value.vi ?? value.en ?? '';
}

export const SURFACES = [
  { id: 'warm-cream', label: 'Warm Cream', dot: '#F3EFE6', accent: '#E5411A' },
  { id: 'klein-chalk', label: 'Klein Chalk', dot: '#F2F1EC', accent: '#0038FF' },
  { id: 'dark-matte', label: 'Dark Matte', dot: '#161615', accent: '#E5411A' },
];

export const PROFILE = {
  brandName: 'DUC TRUNG',
  brandSub: {
    vi: 'CS & STEAM · Dev · Design',
    en: 'CS & STEAM · Dev · Design',
  },
  fullName: {
    vi: 'Nguyễn Đức Trung',
    en: 'Nguyen Duc Trung',
  },
  monogram: 'DT',
  coordinates: '10.98° N · 106.65° E',
  celestialCode: 'PORTFOLIO EDITION · 2026',
  syntheticTitle: {
    vi: 'Giáo viên Tin học & STEAM · Kỹ sư Phần mềm',
    en: 'CS & STEAM Educator · Software Engineer',
  },
  eyebrow: {
    vi: 'HỒ SƠ CÁ NHÂN // PERSONAL DOSSIER',
    en: 'PERSONAL DOSSIER // PROFILE',
  },
  bioIntro: {
    vi: 'Tốt nghiệp Kỹ thuật Phần mềm (.NET) tại Đại học FPT HCM và cựu sinh viên chuyên Toán – Tin THPT Chuyên Hùng Vương. Tôi hiện giảng dạy Tin học & STEM/STEAM (THPT Hà Huy Tập, TEKY Education), gia sư lập trình từ 2021, từng thực tập Front-end tại FPT Software và tự phát triển các công cụ web, hệ thống thiết kế và game độc lập.',
    en: 'Software Engineering (.NET) graduate from FPT University HCMC and former Math–Informatics specialized student at Hung Vuong High School for the Gifted. Currently teaching Informatics & STEM/STEAM (Ha Huy Tap High School, TEKY Education), tutoring coding since 2021, formerly a Front-end Intern at FPT Software, and building minimalist web tools and indie games.',
  },
  avatarPath: './media/avatar.png',
  avatarCaption: 'Nguyễn Đức Trung · 2002',
  dob: '30/01/2002',
  gender: { vi: 'Nam', en: 'Male' },
  phone: '0868 037 559',
  phoneHref: 'tel:0868037559',
  email: 'dctrng.work@gmail.com',
  zaloUrl: 'https://zalo.me/0868037559',
  website: 'github.com/dctrngg',
  websiteUrl: 'https://github.com/dctrngg',
  location: {
    vi: 'Thủ Dầu Một, Bình Dương',
    en: 'Thu Dau Mot, Binh Duong',
  },
  address: {
    vi: '389 Nguyễn Đức Thuận, Hiệp Thành, TDM, Bình Dương',
    en: '389 Nguyen Duc Thuan, Hiep Thanh, TDM, Binh Duong',
  },
  availability: {
    isAvailable: true,
    label: {
      vi: 'Nhận hợp tác giảng dạy, gia sư Tin học & làm website',
      en: 'Open to Teaching, CS Tutoring & Website Projects',
    },
  },
  cvPath: './media/cv.pdf',
  cvAvailable: true,
  disciplines: [
    {
      num: '01',
      label: { vi: 'Giảng dạy STEM / Tin học', en: 'STEM & CS Teaching' },
      focus: {
        vi: 'THPT Hà Huy Tập, TEKY Education & Gia sư 1:1 (Scratch, Python, Pascal, Robotics)',
        en: 'Ha Huy Tap High School, TEKY Education & 1-on-1 Tutoring (Scratch, Python, Robotics)',
      },
    },
    {
      num: '02',
      label: { vi: 'Kỹ thuật Phần mềm', en: 'Software Engineering' },
      focus: {
        vi: 'Cử nhân .NET ĐH FPT HCM · Cựu Front-end Intern FPT Software (React, JS, C#)',
        en: 'FPT Univ .NET Graduate · Former Front-end Intern at FPT Software (React, JS, C#)',
      },
    },
    {
      num: '03',
      label: { vi: 'Thiết kế Hệ thống UI', en: 'UI & Visual Design' },
      focus: {
        vi: 'Lưới Swiss tối giản, giáo án điện tử trực quan & công cụ đồ họa Canvas/SVG',
        en: 'Swiss minimalist grids, visual teaching aids & Canvas/SVG design tools',
      },
    },
    {
      num: '04',
      label: { vi: 'Game Dev Độc lập', en: 'Indie Game Dev' },
      focus: {
        vi: 'Thiết kế gameplay, giảng dạy Game Design (TEKY) & phát triển dự án game 2D/RPG',
        en: 'Gameplay architecture, teaching Game Design (TEKY) & 2D/RPG indie builds',
      },
    },
  ],
  heroMetrics: [
    {
      value: { vi: '5+ Năm', en: '5+ Years' },
      label: { vi: 'Giảng dạy & Gia sư Tin học (2021–nay)', en: 'Teaching & CS Tutoring (2021–Now)' },
    },
    {
      value: 'FPT HCM',
      label: { vi: 'Kỹ thuật Phần mềm · Chuyên ngành .NET', en: 'Software Engineering · .NET Track' },
    },
    {
      value: '04',
      label: { vi: 'Trụ cột: Dạy · Code · Design · Game', en: 'Pillars: Teach · Code · Design · Game' },
    },
    {
      value: '03',
      label: { vi: 'Chứng chỉ Coursera Quốc tế', en: 'Coursera Specializations' },
    },
  ],
  specStrip: [
    {
      k: { vi: 'Định vị', en: 'Identity' },
      v: { vi: 'CS & STEAM Educator · Dev', en: 'CS & STEAM Educator · Dev' },
    },
    {
      k: { vi: 'Nền tảng', en: 'Education' },
      v: { vi: 'ĐH FPT HCM (.NET)', en: 'FPT University HCMC (.NET)' },
    },
    {
      k: { vi: 'Khu vực', en: 'Location' },
      v: { vi: 'Bình Dương / TP.HCM / Remote', en: 'Binh Duong / HCMC / Remote' },
    },
    {
      k: { vi: 'Điện thoại', en: 'Phone' },
      v: '0868 037 559',
    },
    {
      k: { vi: 'Năm sinh', en: 'Born' },
      v: '30/01/2002',
    },
  ],
  socials: [
    {
      id: 'zalo',
      label: 'Zalo',
      handle: 'zalo.me/0868037559',
      url: 'https://zalo.me/0868037559',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'dctrng.work@gmail.com',
      url: 'mailto:dctrng.work@gmail.com',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/dctrngg',
      url: 'https://github.com/dctrngg',
    },
    {
      id: 'phone',
      label: { vi: 'Điện thoại', en: 'Phone' },
      handle: '0868 037 559',
      url: 'tel:0868037559',
    },
  ],
};

export const CV_DATA = {
  summary: {
    vi: 'Giáo viên Tin học & STEM/STEAM có nền tảng Kỹ thuật Phần mềm bài bản (Đại học FPT HCM), kết hợp kinh nghiệm đứng lớp từ Tiểu học đến THPT với thực chiến lập trình Front-end tại FPT Software. Thế mạnh triển khai hoạt động thực hành trực quan theo phương pháp dạy học theo dự án (PBL), giữ nhịp lớp kiên nhẫn, phối hợp chặt chẽ cùng phụ huynh và tự xây dựng công cụ phần mềm, thiết kế UI cũng như phát triển game phục vụ học tập.',
    en: 'Informatics and STEM/STEAM educator with a Software Engineering (.NET) degree from FPT University HCMC and hands-on Front-end experience at FPT Software. Combines classroom teaching from Primary to High School with Project-Based Learning (PBL), visual interactive exercises, attentive student progress reporting, and independent web/game development.',
  },
  experience: [
    {
      id: 'exp-hahuytap',
      period: { vi: '08/2026 — Hiện tại', en: '08/2026 — Present' },
      organization: {
        vi: 'THPT Hà Huy Tập',
        en: 'Ha Huy Tap High School',
      },
      location: { vi: 'Bình Dương', en: 'Binh Duong' },
      role: {
        vi: 'Giáo viên môn Tin Học',
        en: 'High School Informatics Teacher',
      },
      summary: {
        vi: 'Chịu trách nhiệm trực tiếp giảng dạy môn Tin học theo chương trình chính khóa của nhà trường.',
        en: 'Responsible for delivering the official high school Informatics & Computer Science curriculum.',
      },
      bullets: {
        vi: [
          'Giảng dạy môn Tin học theo chuẩn chương trình giáo dục phổ thông cho học sinh bậc THPT.',
          'Kết hợp bài giảng lý thuyết với thực hành trực quan giúp học sinh nắm chắc tư duy thuật toán và tin học ứng dụng.',
        ],
        en: [
          'Delivered standard high school Informatics coursework across core CS and applied computing topics.',
          'Paired theoretical lessons with hands-on lab exercises to strengthen algorithmic problem solving.',
        ],
      },
      tags: {
        vi: ['Tin học THPT', 'Thuật toán', 'Giáo án điện tử'],
        en: ['High School CS', 'Algorithms', 'Digital Lesson Plans'],
      },
    },
    {
      id: 'exp-teky',
      period: { vi: '09/2024 — Hiện tại', en: '09/2024 — Present' },
      organization: {
        vi: 'TEKY Education',
        en: 'TEKY Education',
      },
      location: { vi: 'Giảng dạy trực tiếp', en: 'On-site Classroom' },
      role: {
        vi: 'Giảng viên STEM',
        en: 'STEM Instructor',
      },
      summary: {
        vi: 'Trực tiếp đứng lớp và giảng dạy các khóa học STEM, Lập trình và Robotics cho học sinh từ Tiểu học đến THCS.',
        en: 'Teaching STEM, Coding, and Robotics courses for Primary through Middle School students.',
      },
      bullets: {
        vi: [
          'Trực tiếp đứng lớp giảng dạy các khóa STEM, Lập trình (Scratch, Python cơ bản, Game Design) và Robotics cho học sinh Tiểu học – THCS.',
          'Áp dụng phương pháp giáo dục tích cực, dạy học theo dự án (PBL – Project-Based Learning) giúp học sinh tự xây dựng sản phẩm và thuyết trình bảo vệ dự án.',
          'Biên soạn giáo án, chuẩn bị học liệu trực quan, quản lý trật tự lớp học và đảm bảo an toàn thiết bị học tập.',
          'Đánh giá, nhận xét chi tiết tiến độ học tập của từng học sinh và phối hợp chặt chẽ với phụ huynh để tối ưu hiệu quả tiếp thu.',
          'Hướng dẫn học sinh tham gia các cuộc thi, sự kiện sáng tạo công nghệ cấp học viện.',
        ],
        en: [
          'Taught STEM, Programming (Scratch, Python fundamentals, Game Design), and Robotics for Primary and Middle School students.',
          'Applied active Project-Based Learning (PBL) guiding students to build working products and pitch their projects.',
          'Authored lesson plans, prepared visual teaching materials, managed classroom discipline, and ensured lab hardware safety.',
          'Tracked individual student progress with detailed parent evaluations to maximize learning outcomes.',
          'Coached students for academy-level technology and creative innovation competitions.',
        ],
      },
      tags: ['Scratch', 'Python', 'Game Design', 'Robotics', 'PBL'],
    },
    {
      id: 'exp-freelance-tutor',
      period: { vi: '10/2021 — Hiện tại', en: '10/2021 — Present' },
      organization: {
        vi: 'Freelance & Gia sư Tin học | Hướng dẫn Lập trình',
        en: 'Freelance & Informatics Tutor | Coding Mentor',
      },
      location: { vi: '1:1 / Trực tuyến', en: '1-on-1 / Hybrid' },
      role: {
        vi: 'Gia sư luyện thi & Phát triển công cụ phần mềm',
        en: 'Competitive CS Tutor & Indie Developer',
      },
      summary: {
        vi: 'Kèm cặp 1:1 môn Tin học, tư duy lập trình và phát triển các phần mềm, website portfolio phục vụ việc dạy và học.',
        en: '1-on-1 Informatics & programming mentorship alongside building interactive web tools for teaching.',
      },
      bullets: {
        vi: [
          'Gia sư 1:1 môn Tin học và tư duy lập trình (Pascal, Python cơ bản, Cấu trúc dữ liệu & Thuật toán nền tảng).',
          'Hướng dẫn học sinh tiếp cận tư duy logic, phương pháp giải quyết vấn đề và xây dựng các bài tập/dự án nhỏ.',
          'Phát triển các sản phẩm phần mềm, website portfolio cá nhân phục vụ việc ứng dụng công nghệ trực quan vào học tập và giảng dạy.',
        ],
        en: [
          'Tutored 1-on-1 Informatics and programming logic (Pascal, Python fundamentals, Data Structures & Algorithms).',
          'Coached students in structured problem-solving methods through small guided software projects.',
          'Developed custom web software and visual interactive tools supporting intuitive learning and instruction.',
        ],
      },
      tags: ['Pascal', 'Python', 'DSA', 'Web Tools', '1:1 Mentoring'],
    },
    {
      id: 'exp-fsoft',
      period: { vi: '08/2023 — 12/2023', en: '08/2023 — 12/2023' },
      organization: {
        vi: 'FPT Software',
        en: 'FPT Software',
      },
      location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
      role: {
        vi: 'Internship Front-end Software Engineer',
        en: 'Front-end Software Engineer Intern',
      },
      summary: {
        vi: 'Tham gia phát triển và tối ưu giao diện người dùng (UI) cho các ứng dụng web trong môi trường doanh nghiệp.',
        en: 'Developed and optimized production web user interfaces alongside design and backend engineering teams.',
      },
      bullets: {
        vi: [
          'Phát triển và tối ưu giao diện người dùng (UI) cho các ứng dụng web bằng React, HTML, CSS và JavaScript.',
          'Phối hợp với nhóm thiết kế và backend để xây dựng trải nghiệm người dùng mượt mà, nhất quán và hiệu quả.',
          'Học hỏi, nghiên cứu và áp dụng các xu hướng, công nghệ front-end mới nhằm nâng cao chất lượng sản phẩm và hiệu suất làm việc.',
        ],
        en: [
          'Built and refined web application user interfaces using React, HTML, CSS, and JavaScript.',
          'Collaborated closely with UI/UX designers and backend engineers to deliver smooth, consistent user flows.',
          'Researched modern front-end patterns to elevate code maintainability and team delivery speed.',
        ],
      },
      tags: ['React', 'JavaScript', 'HTML/CSS', 'UI Engineering'],
    },
  ],
  education: [
    {
      id: 'edu-fpt',
      period: { vi: '10/2020 — Tốt nghiệp', en: '10/2020 — Graduated' },
      institution: {
        vi: 'Đại học FPT HCM',
        en: 'FPT University HCMC',
      },
      degree: {
        vi: 'Kỹ Thuật Phần Mềm — Chuyên ngành hẹp .NET',
        en: 'B.Sc. in Software Engineering (.NET Specialization)',
      },
      detail: {
        vi: 'Đào tạo bài bản về kiến trúc phần mềm, lập trình hướng đối tượng (C#/.NET), cơ sở dữ liệu, quy trình SDLC và thực tập doanh nghiệp tại FPT Software.',
        en: 'Comprehensive engineering training covering OOP (C#/.NET), databases, Software Development Lifecycle (SDLC), and industry internship at FPT Software.',
      },
    },
    {
      id: 'edu-hungvuong',
      period: '2017 — 2020',
      institution: {
        vi: 'THPT Chuyên Hùng Vương (Bình Dương)',
        en: 'Hung Vuong High School for the Gifted',
      },
      degree: {
        vi: 'Chuyên Toán – Tin',
        en: 'Specialized Mathematics & Informatics Track',
      },
      detail: {
        vi: 'Tốt nghiệp loại Khá. Xây dựng nền tảng vững chắc về Toán học, tư duy giải thuật và Tin học chuyên sâu.',
        en: 'Graduated with Good standing. Built strong foundations in competitive mathematics and algorithmic Informatics.',
      },
    },
  ],
  skillGroups: [
    {
      num: '01',
      title: { vi: 'Chuyên môn & Giảng dạy (STEAM)', en: 'Teaching & STEM / STEAM' },
      items: {
        vi: [
          'Giáo dục STEM / STEAM',
          'Dạy học theo dự án (PBL)',
          'Quản lý lớp học',
          'Xây dựng giáo án điện tử',
          'Truyền đạt & Thuyết trình trực quan',
          'Đánh giá tiến độ học sinh',
        ],
        en: [
          'STEM / STEAM Pedagogy',
          'Project-Based Learning (PBL)',
          'Classroom Management',
          'Digital Lesson Authoring',
          'Visual Presentation & Storytelling',
          'Student Progress Assessment',
        ],
      },
    },
    {
      num: '02',
      title: { vi: 'Công nghệ & Lập trình', en: 'Engineering & Programming' },
      items: {
        vi: [
          'Python · C# / .NET',
          'ReactJS · JavaScript · HTML/CSS',
          'Pascal · Cấu trúc dữ liệu & Thuật toán',
          'Robotics · Scratch / Blockly',
          'Công cụ AI ứng dụng',
          'Office 365 & Google Workspace',
        ],
        en: [
          'Python · C# / .NET',
          'ReactJS · JavaScript · HTML/CSS',
          'Pascal · Data Structures & Algorithms',
          'Robotics · Scratch / Blockly',
          'Applied AI Productivity Tools',
          'Office 365 & Google Workspace',
        ],
      },
    },
    {
      num: '03',
      title: { vi: 'Thiết kế & Game Dev', en: 'UI Design & Game Development' },
      items: {
        vi: [
          'Game Design (Cơ chế & Vòng lặp)',
          'Swiss Minimalist Grid & UI',
          'Canvas 2D & Vector SVG',
          'Web Design (Coursera Spec)',
          'Học liệu & Đồ họa trực quan',
          'Game Prototyping 2D/RPG',
        ],
        en: [
          'Game Design (Mechanics & Loops)',
          'Swiss Minimalist Grid & UI',
          'Canvas 2D & Vector SVG',
          'Web Design Principles',
          'Visual Learning Assets',
          '2D / RPG Game Prototyping',
        ],
      },
    },
    {
      num: '04',
      title: { vi: 'Kỹ năng mềm & Tổ chức', en: 'Soft Skills & Leadership' },
      items: {
        vi: [
          'Giao tiếp & Thấu hiểu tâm lý học sinh',
          'Phối hợp trợ giảng & phụ huynh',
          'Làm việc nhóm',
          'Quản lý thời gian',
          'Giải quyết vấn đề linh hoạt',
          'Quản lý nhân sự sự kiện',
        ],
        en: [
          'Student Empathy & Communication',
          'Parent & Co-teacher Alignment',
          'Cross-functional Teamwork',
          'Time Management',
          'Adaptive Problem Solving',
          'Event HR Coordination',
        ],
      },
    },
  ],
  certificates: [
    {
      year: '2023',
      name: 'CertNexus Certified Ethical Emerging Technologist Specialization',
      issuer: 'Coursera',
    },
    {
      year: '2022',
      name: 'Software Development Lifecycle Specialization',
      issuer: 'Coursera',
    },
    {
      year: '2022',
      name: 'Web Design for Everybody: Basics of Web Development & Coding Specialization',
      issuer: 'Coursera',
    },
  ],
  activities: [
    {
      id: 'act-hvc',
      period: '10/2018 — 06/2022',
      organization: {
        vi: 'Nhóm Tình Nguyện Hùng Vương Concert',
        en: 'Hung Vuong Concert Volunteer Group',
      },
      role: {
        vi: 'Trưởng Ban Nhân Sự — Phó Ban Thường trực',
        en: 'Head of HR — Standing Vice-Chair',
      },
      summary: {
        vi: 'Điều phối nhân sự và tổ chức chương trình ca nhạc gây quỹ từ thiện tại tỉnh Bình Dương, lan tỏa giá trị tích cực đến cộng đồng và những hoàn cảnh khó khăn.',
        en: 'Coordinated volunteers and co-led charity music fundraising concerts across Binh Duong province supporting disadvantaged communities.',
      },
    },
  ],
  languages: [
    {
      name: { vi: 'Tiếng Việt', en: 'Vietnamese' },
      level: { vi: 'Ngôn ngữ bản ngữ — Giảng dạy, thuyết trình & báo cáo', en: 'Native — Instruction, reporting & mentoring' },
    },
    {
      name: { vi: 'Tiếng Anh', en: 'English' },
      level: { vi: 'Đọc hiểu tài liệu kỹ thuật & hoàn thành 3 chuyên ngành Coursera', en: 'Technical docs & 3 Coursera Specializations completed' },
    },
  ],
};

export const CATEGORIES = [
  { id: 'all', label: { vi: 'Tất cả', en: 'All' } },
  { id: 'teaching', label: { vi: 'Giảng dạy', en: 'Teaching' } },
  { id: 'design', label: { vi: 'Thiết kế', en: 'Design' } },
  { id: 'engineering', label: { vi: 'Lập trình', en: 'Engineering' } },
  { id: 'gamedev', label: { vi: 'Game Dev', en: 'Game Dev' } },
];

const RAW_PROJECTS = [
  {
    id: 'chroma-py-ide',
    index: '01',
    year: '2026',
    category: 'teaching',
    featured: true,
    isTemplate: false,
    plateType: 'wasm-ide',
    plateLabel: 'CHROMA_PY',
    plateSub: 'CPYTHON 3.12 WASM // 344 TESTS',
    coverImage: './media/work-chroma-py.png',
    title: {
      vi: 'CHROMA_PY — Nền Tảng Học & Chấm Bài Python Tin Học 10',
      en: 'CHROMA_PY — Cloud Python Web IDE & Auto-Grader',
    },
    summary: {
      vi: 'Web IDE Python chạy CPython 3.12 trực tiếp trên trình duyệt qua Pyodide WebAssembly Worker, kèm Monaco Editor, 59 bài tập Tin học 10 (344 test cases), Dashboard giáo viên và cơ chế chống gian lận.',
      en: 'Browser-native Python Web IDE powered by CPython 3.12 WebAssembly in a dedicated Web Worker, pairing Monaco Editor with 59 high-school CS exercises (344 test cases), Instructor Dashboard, and anti-cheat controls.',
    },
    stack: ['React 18', 'TypeScript', 'Pyodide WASM', 'Monaco Editor', 'Firebase'],
    role: {
      vi: 'Tác giả & Giáo viên – Kỹ sư chính',
      en: 'Creator & Lead CS Engineer',
    },
    timeline: '2026 · Active',
    client: {
      vi: 'cococode.site · Tin học 10',
      en: 'cococode.site · Grade 10 CS',
    },
    status: {
      vi: 'Đang vận hành thực tế',
      en: 'Live in Production',
    },
    overview: {
      vi: 'Phát triển nền tảng thực hành và chấm điểm Python tự động chuẩn chương trình SGK Tin học 10 theo ngôn ngữ Chroma UI Technical Bento Grid, giúp học sinh code ngay trên trình duyệt mà không cần cài đặt môi trường.',
      en: 'Engineered a serverless Python learning and auto-grading platform aligned with Grade 10 Informatics, built on the Chroma Technical Bento Grid system with zero local setup required.',
    },
    challenge: {
      vi: 'Máy phòng lab trường phổ thông cấu hình hạn chế, học sinh dễ làm treo trình duyệt với vòng lặp vô hạn while True, xung đột bộ gõ Unikey/Telex trong editor và tình trạng sao chép đề/dán code từ AI.',
      en: 'Keeping school-lab execution responsive despite infinite loops, preventing Vietnamese Unikey/Telex input conflicts in the editor, supporting interactive input(), and curbing AI copy-paste.',
    },
    solution: {
      vi: 'Tách CPython 3.12 WebAssembly sang Dedicated Web Worker hỗ trợ ngắt tiến trình tức thì ([■] STOP) và continuation bridge cho input(), cấu hình Monaco Editor chuẩn PEP 8 cùng bộ Test Runner 344 test cases trên Firestore & Local Emulator.',
      en: 'Isolated CPython 3.12 WASM inside a Dedicated Web Worker with instant termination and an interactive input() bridge, tuned Monaco Editor for Vietnamese IME, and built a 344-test automated grader backed by Firebase.',
    },
    highlights: {
      vi: [
        '59 bài tập bám sát SGK Tin học 10 (Bài 16–31) kèm 344 bộ test case công khai & ẩn.',
        'Thực thi serverless bằng Pyodide WASM trong Web Worker riêng biệt, hỗ trợ Projector Mode & Instructor Dashboard.',
        'Tích hợp Anti-Cheat Engine khóa sao chép đề bài và chặn dán code (Ctrl+V/Cmd+V) vào Editor.',
      ],
      en: [
        '59 curriculum-aligned exercises (Lessons 16–31) backed by 344 public and hidden test cases.',
        'Dedicated Web Worker CPython 3.12 WASM runtime with instant SIGKILL reset, Projector Mode, and Instructor Dashboard.',
        'Silent Anti-Cheat Engine blocking prompt copying and paste shortcuts inside Monaco Editor.',
      ],
    },
    metrics: [
      { value: '59', label: { vi: 'Bài tập Python Tin 10', en: 'Grade 10 Exercises' } },
      { value: '344', label: { vi: 'Bộ Test tự động', en: 'Auto Test Cases' } },
      { value: 'WASM', label: { vi: 'CPython 3.12 Worker', en: 'CPython 3.12 Worker' } },
    ],
    links: {
      live: 'https://cococode.site',
      github: 'https://github.com/dctrngg/WEBLEARNPYTHON',
    },
  },
  {
    id: 'atelier-grid-studio',
    hidden: true,
    index: '02',
    year: '2026',
    category: 'engineering',
    featured: true,
    isTemplate: false,
    plateType: 'swiss-studio',
    plateLabel: 'ATELIER',
    plateSub: '5120 × 2880 // 33 GRID SYSTEMS',
    coverImage: null,
    title: {
      vi: 'Cutting Mat Studio — Trình Tạo Hình Nền Vector 5K & Mockup',
      en: 'Cutting Mat Studio — 5K Vector Wallpaper & Mockup Engine',
    },
    summary: {
      vi: 'Ứng dụng web thuần Vanilla JS + Canvas 2D/SVG tạo 33 hệ lưới toán học (DIN 476, Axonometric 30°, Fourier, Swiss Baseline...), 46 bộ mẫu, mockup phần cứng Apple thật 2.5K và đóng gói Gumroad ZIP tự động.',
      en: 'Browser-native Vanilla JS + Canvas 2D/SVG generator featuring 33 mathematical grid systems, 46 curated presets, 2.5K real Apple hardware mockups, and automated Gumroad ZIP kit packaging.',
    },
    stack: ['JavaScript', 'Canvas 2D', 'SVG Engine', 'JSZip'],
    role: {
      vi: 'Tác giả & Kỹ sư chính',
      en: 'Creator & Lead Engineer',
    },
    timeline: '2026 · Q4',
    client: {
      vi: 'Dự án Sản phẩm Số Độc lập',
      en: 'Independent Digital Product',
    },
    status: {
      vi: 'Hoàn thiện',
      en: 'Production',
    },
    overview: {
      vi: 'Kết hợp tư duy Thiết kế Lưới và Toán hình học để tạo công cụ đồ họa tối giản chạy trên trình duyệt, xuất đồng thời PNG 5K, file vector SVG gốc và bộ ảnh bìa sản phẩm chuẩn thương mại.',
      en: 'Unifies Swiss grid geometry and client-side rendering into a precision studio capable of simultaneous 5K PNG, master SVG, and multi-device mockup export.',
    },
    challenge: {
      vi: 'Giữ bản xem trước Canvas 2D và file SVG xuất ra khớp nhau tuyệt đối từng pixel dù thay đổi 16 font chữ OFL, 22 bảng màu, lớp Base Grid Underlay hay đổi tỷ lệ Desktop/Mobile.',
      en: 'Guaranteeing 1:1 pixel parity between live Canvas 2D renders and SVG exports across 16 open fonts, 22 palettes, Base Grid Underlay layers, and device ratios.',
    },
    solution: {
      vi: 'Xây dựng bộ Master Square Grid snap (<0.05px sai số), động cơ Base Grid Underlay độc lập (5%–100%) và pipeline Studio Mockup dùng ảnh khung Apple thật kết hợp JSZip.',
      en: 'Engineered a divisor-locked Master Square Grid (<0.05px error), independent Base Grid Underlay compositing, and a real-bezel Apple Studio Mockup JSZip exporter.',
    },
    highlights: {
      vi: [
        '33 hệ lưới vector & 46 mẫu thiết kế (DIN 476 1:√2, Axonometric 30°, Fourier Signal Plot, Swiss Baseline, Bauhaus...).',
        '16 font chữ SIL Open Font License, 15 hiệu ứng ánh sáng kiến trúc & 12 bảng màu + Flat-Matte Pop.',
        'Xuất 1 thumbnail 1200×1200 + 9 mockup 2560×1440 (Studio Display, MacBook Pro, Dual iPhone 16 Pro Max).',
      ],
      en: [
        '33 mathematical grid systems & 46 presets (DIN 476 1:√2, Axonometric 30°, Fourier Signal, Swiss Baseline, Bauhaus).',
        '16 SIL OFL fonts, 15 architectural light overlays, and curated Minimal + Flat-Matte Pop palettes.',
        'Exports 5K PNG, clean vector SVG, and a full Gumroad kit (1200×1200 thumb + 9 real Apple hardware mockups).',
      ],
    },
    metrics: [
      { value: '33', label: { vi: 'Hệ lưới Vector', en: 'Vector Grid Systems' } },
      { value: '46', label: { vi: 'Bộ mẫu có sẵn', en: 'Curated Presets' } },
      { value: '<0.05px', label: { vi: 'Sai số căn lưới', en: 'Grid Accuracy' } },
    ],
    links: { live: '', github: '' },
  },
  {
    id: 'brushwild-rpg',
    index: '03',
    year: '2026',
    category: 'gamedev',
    featured: true,
    isTemplate: false,
    plateType: 'sketchbook-terrain',
    plateLabel: 'BRUSHWILD',
    plateSub: 'UNITY 6 URP // 480M × 480M WORLD',
    coverImage: './media/work-brushwild.png',
    title: {
      vi: 'BrushwildRPG — Game Hành Động Nhập Vai 3D Sketchbook',
      en: 'BrushwildRPG — 3D Hand-Drawn Sketchbook Action RPG',
    },
    summary: {
      vi: 'Game Action RPG 3D phong cách bút chì – màu nước Ghibli trên Unity 6 URP (44 commits): thế giới mở 480m × 480m gồm 4 thị trấn, 87 NPC có lịch trình 24h, 12 Đền Màu và 4 Hang Rồng.',
      en: '3D pen-and-colored-pencil Action RPG built in Unity 6 URP (44 commits): a 480m × 480m open sketchbook world with 4 towns, 87 scheduled NPCs, 12 Color Shrines, and 4 Dragon Lair bosses.',
    },
    stack: ['Unity 6 URP', 'C#', 'HLSL Shaders', 'Cinemachine 3'],
    role: {
      vi: 'Solo Game Developer & Shader Architect',
      en: 'Solo Game Developer & Shader Architect',
    },
    timeline: '2026 · Active',
    client: {
      vi: 'Dự án Indie (Chuẩn bị Demo itch.io)',
      en: 'Indie Build (Ch.1 Demo Track)',
    },
    status: {
      vi: 'Đang hoàn thiện Demo Ch.1',
      en: 'Ch.1 Demo Polish',
    },
    overview: {
      vi: 'Xây dựng thế giới mở Sketchbook 3D chuyển đổi mượt mà từ nét phác thảo đơn sắc sang màu nước & bút mực nâu khi người chơi thức tỉnh các Đền Màu trên bản đồ.',
      en: 'Built an open-world 3D Action RPG where activating Color Shrines organically restores hand-drawn watercolor and sepia-ink palettes across monochrome sketchbook terrain.',
    },
    challenge: {
      vi: 'Giữ nét chì và vân giấy bám chặt bề mặt vật thể 3D khi xoay camera 360° (không bị trôi vân) đồng thời đảm bảo > 60 FPS trên cả MacBook M1 Pro lẫn laptop Windows iGPU.',
      en: 'Anchoring pencil grain and cross-hatching strictly to 3D object surfaces during 360° camera orbits while sustaining > 60 FPS on both Apple Silicon and Windows integrated GPUs.',
    },
    solution: {
      vi: 'Viết shader URP 17.6 Render Graph triplanar bám tọa độ object-world kết hợp Auto AMD FSR 1.0, Static Occlusion, gộp SkinnedMesh và Zero-GC UGUI HUD.',
      en: 'Wrote custom triplanar object-world URP 17.6 shaders paired with Auto AMD FSR 1.0, Static Occlusion baking, SMR merging, and a Zero-GC UGUI HUD.',
    },
    highlights: {
      vi: [
        'Bản đồ 480m × 480m với 4 thị trấn (105+ công trình), 87 NPC sinh hoạt 24h, 71 sinh vật & 4 Dragon Lair Boss.',
        'Shader kép Monochrome B&W ↔ Ghibli Watercolor bám bề mặt không trôi khi xoay camera.',
        'Đạt 118–128 FPS trên Apple M1 Pro và 77–107 FPS trên Windows iGPU baseline (Auto FSR).',
      ],
      en: [
        '480m × 480m open world housing 4 towns (105+ buildings), 87 24h-scheduled NPCs, 71 wildlife, and 4 Dragon Lair Bosses.',
        'Surface-anchored dual-branch shader restoring monochrome ink sketches into soft watercolor tones.',
        'Benchmarked at 118–128 FPS on Apple M1 Pro and 77–107 FPS on Windows integrated GPU baseline.',
      ],
    },
    metrics: [
      { value: '480m²', label: { vi: 'Thế giới Sketchbook', en: 'Open World Scale' } },
      { value: '87', label: { vi: 'NPC lịch trình 24h', en: 'Scheduled NPCs' } },
      { value: '120 FPS', label: { vi: 'Hiệu năng M1 Pro', en: 'M1 Pro Perf' } },
    ],
    links: { live: '', github: '' },
  },
  {
    id: 'hvc-gameon',
    index: '03',
    year: '2026',
    category: 'engineering',
    featured: false,
    plateType: 'ticket-matrix',
    plateLabel: 'GAME ON',
    plateSub: 'REACT 19 // THREE.JS · PAYOS',
    coverImage: './media/work-hvc-gameon.jpg',
    title: {
      vi: 'Hùng Vương Concert: GAME ON — Landing Page 3D & Hệ Thống Vé',
      en: 'Hung Vuong Concert: GAME ON — 3D Retro Landing & Ticketing',
    },
    summary: {
      vi: 'Landing page chính thức của Hùng Vương Concert 2026 (React 19, Three.js, GSAP, MapLibre GL) thiết kế theo phong cách game retro qua 9 stage tương tác cùng phân hệ đặt vé /ticket tích hợp Firebase & PayOS VietQR.',
      en: 'Official charity concert website for Hung Vuong Concert 2026 (React 19, Three.js, GSAP, MapLibre GL) built as a 9-stage retro game experience paired with Firebase + PayOS VietQR e-ticketing (/ticket).',
    },
    stack: ['React 19', 'Three.js', 'GSAP / Lenis', 'Firebase', 'PayOS'],
    role: {
      vi: 'Thành viên Web Team & Tác giả Module Vé',
      en: 'Web Contributor & Ticketing Architect',
    },
    timeline: '2024 — 2026',
    client: {
      vi: 'Hùng Vương Concert · Từ thiện Bình Dương',
      en: 'Hung Vuong Charity Concert',
    },
    status: {
      vi: 'Đang hoạt động (Vercel)',
      en: 'Live on Vercel',
    },
    overview: {
      vi: 'Xây dựng website tương tác cho đêm nhạc gây quỹ từ thiện Hùng Vương Concert 2026: GAME ON, biến toàn bộ hành trình xem line-up, ký ức mùa trước, chọn nghệ sĩ và mua vé thành các "stage" trò chơi.',
      en: 'Crafted an interactive game-inspired web experience for Hung Vuong Charity Concert 2026: GAME ON, turning every section from Hero mini-game to artist select and ticketing into playable stages.',
    },
    challenge: {
      vi: 'Kết hợp đồ họa 3D nặng (chữ voxel ASCII, thành phố pixel, cầu ảnh 3D Memory Card, máy arcade tương tác Web Audio) với luồng cuộn mượt trên cả desktop và mobile cùng hệ thống đặt/soát vé ổn định.',
      en: 'Pairing rich Three.js 3D voxel scenes, GSAP scroll triggers, and Web Audio arcade interactions with smooth mobile UX and reliable Firebase + PayOS VietQR ticket checkout.',
    },
    solution: {
      vi: 'Phối hợp kiến trúc React 19 + Three.js + GSAP ScrollTrigger/Lenis + MapLibre GL ở tầng trình diễn, kết nối trực tiếp với phân hệ /ticket (Firebase Auth, Firestore & PayOS Napas247) xử lý đặt vé, tra cứu, admin và check-in.',
      en: 'Combined React 19, Three.js, GSAP ScrollTrigger, Lenis smooth scrolling, and MapLibre GL with an integrated /ticket flow on Firebase Auth/Firestore and PayOS for instant QR checkout and gate check-in.',
    },
    highlights: {
      vi: [
        'Hero chữ GAME ON dựng khối voxel 3D kèm ký tự ASCII trên nền thành phố pixel & mini-game PLAY chơi ngay.',
        '9 Stage tương tác: cầu ảnh 3D Memory Card, máy arcade Artist Select kèm Web Audio SFX, bản đồ MapLibre GL.',
        'Phân hệ /ticket dùng Firebase (Auth, Firestore) + PayOS hỗ trợ đặt vé, tra cứu đơn, admin & check-in cổng.',
      ],
      en: [
        '3D voxel ASCII GAME ON hero rendered over a pixel cityscape with an embedded playable PLAY mini-game.',
        '9 interactive stages featuring a 3D photo Memory Card bridge, Web Audio arcade Artist Select, and MapLibre GL map.',
        'Full /ticket module backed by Firebase Auth/Firestore & PayOS for checkout, order lookup, admin, and check-in.',
      ],
    },
    metrics: [
      { value: '09', label: { vi: 'Stages tương tác', en: 'Interactive Stages' } },
      { value: '3D', label: { vi: 'Three.js + GSAP', en: 'Three.js + GSAP' } },
      { value: 'PayOS', label: { vi: 'Đặt vé & Check-in', en: 'Ticketing & Check-in' } },
    ],
    links: {
      live: 'https://hvc-gameon.vercel.app',
      github: '',
    },
  },
  {
    id: 'atelier-swiss-system',
    index: '04',
    year: '2026',
    category: 'design',
    featured: false,
    plateType: 'meridian-globe',
    plateLabel: 'Meridian.',
    plateSub: 'SWISS SYSTEM // 04',
    coverImage: './media/work-atelier-swiss.png',
    title: {
      vi: 'Atelier Swiss — Hệ Thống Thiết Kế, Storefront & Portfolio CV',
      en: 'Atelier Swiss — Design System, Storefront & CV Architecture',
    },
    summary: {
      vi: 'Hệ Design System 0px dùng chung cho trang trưng bày sản phẩm số (Atelier Grid Landing) và Portfolio kiêm CV A4 này — tích hợp 3 bề mặt Warm Cream / Klein Chalk / Dark Matte và quả cầu Meridian 3D tương tác.',
      en: 'A unified 0px Swiss Design System powering both the Atelier Grid storefront and this Portfolio + A4 CV architecture, with 3 surface modes, live telemetry crosshairs, and an interactive 3D Meridian globe.',
    },
    stack: ['React 19', 'Design Tokens', 'CSS Grid', 'A4 Print CSS'],
    role: {
      vi: 'Thiết kế Hệ thống & UI Engineer',
      en: 'Design Systems & UI Engineer',
    },
    timeline: '2026 · Q4',
    client: {
      vi: 'Hồ sơ & Cửa hàng Cá nhân',
      en: 'Personal Architecture & Storefront',
    },
    status: {
      vi: 'Hoàn thiện',
      en: 'Shipped',
    },
    overview: {
      vi: 'Đồng bộ hóa nhận diện thị giác giữa Landing Page sản phẩm số và Hồ sơ năng lực cá nhân dựa trên ngôn ngữ bảng cắt kỹ thuật 12×7, kiểu chữ Space Grotesk dựng thẳng và lưới cấu trúc 12 cột.',
      en: 'Unified product landing pages and personal CV architecture under one precision 12×7 cutting-mat frame, upright Space Grotesk typography, and strict hairline grid tokens.',
    },
    challenge: {
      vi: 'Đảm bảo các yếu tố tương tác (quả cầu Meridian 3D, đường ngắm tọa độ, hạt Matte Grain) vừa tạo dấu ấn thẩm mỹ vừa giữ độ tương phản sắc nét trên Desktop, Mobile 390px và bản in giấy trắng A4.',
      en: 'Balancing kinetic visual craft (3D Meridian globe, HUD crosshairs, subtle matte paper grain) with crisp legibility on Desktop, 390px Mobile, and clean white A4 prints.',
    },
    solution: {
      vi: 'Tách biệt lớp dữ liệu song ngữ VI/EN tập trung tại portfolioData.js, dùng SVG deterministic grain mật độ nhẹ (3.6%–4.5%) và stylesheet @media print riêng.',
      en: 'Structured a single bilingual schema with CSS custom property themes, subtle 3.6%–4.5% archival grain overlay, and a dedicated print-only A4 CV DOM.',
    },
    highlights: {
      vi: [
        'Khung bảng cắt 12×7 chia vạch 1/4 đồng bộ tọa độ trục X/Y trực tiếp theo con trỏ.',
        'Chuyển đổi tức thì 3 bề mặt màu + song ngữ VI/EN + lưới 12 cột (phím G).',
        'Đạt 0px tràn ngang trên Mobile 390px và xuất PDF/In CV A4 sạch trên nền trắng.',
      ],
      en: [
        '12×7 architectural cutting mat frame with quarter-unit ticks synchronized to live cursor telemetry.',
        'Instant 3-surface switching, live VI/EN toggle, and interactive 12-column grid overlay (G key).',
        'Verified 0px horizontal overflow on 390px mobile and clean paper-white A4 CV print layout.',
      ],
    },
    metrics: [
      { value: '3', label: { vi: 'Bề mặt màu sắc', en: 'Color Surfaces' } },
      { value: '0px', label: { vi: 'Tràn ngang Mobile', en: 'Mobile Overflow' } },
      { value: 'A4', label: { vi: 'Chuẩn in CV PDF', en: 'Print-Ready CV' } },
    ],
    links: { live: '', github: '' },
  },
  {
    id: 'teky-teaching-suite',
    index: '06',
    year: '2024–2026',
    category: 'teaching',
    featured: false,
    plateType: 'din-modular',
    plateLabel: 'TEKY LAB',
    plateSub: 'K1–K12 STEM // LIVE TOOLS',
    coverImage: null,
    title: {
      vi: 'TEKY Classroom Suite & Giáo Án STEM / PBL',
      en: 'TEKY Classroom Tools & STEM / PBL Curriculum',
    },
    summary: {
      vi: 'Bộ công cụ web thực dụng phục vụ giảng dạy tại TEKY Education (tekylognote & tekyaccount triển khai trên Vercel) kết hợp chương trình giảng dạy STEM/Robotics & gia sư Tin học 1:1 từ năm 2021.',
      en: 'Purpose-built classroom web utilities deployed on Vercel for TEKY Education (tekylognote & tekyaccount) alongside K1–K12 STEM/PBL teaching at Ha Huy Tap High School and 1-on-1 CS mentoring since 2021.',
    },
    stack: ['HTML/CSS/JS', 'Vercel', 'Scratch', 'Python / DSA', 'PBL'],
    role: {
      vi: 'Giáo viên Tin học & Giảng viên STEM',
      en: 'Informatics Teacher & STEM Instructor',
    },
    timeline: {
      vi: '2021 — Hiện tại',
      en: '2021 — Present',
    },
    client: {
      vi: 'THPT Hà Huy Tập · TEKY · Học viên 1:1',
      en: 'High School · TEKY · Private Students',
    },
    status: {
      vi: 'Đang giảng dạy & sử dụng',
      en: 'Active in Classrooms',
    },
    overview: {
      vi: 'Phát triển các tiện ích web gọn nhẹ giải quyết bài toán vận hành lớp học hằng ngày (soạn báo cáo tiến độ gửi phụ huynh, tra cứu tài khoản học viên) song song với lộ trình giảng dạy PBL từ Tiểu học đến THPT.',
      en: 'Built lightweight zero-friction classroom tools to streamline parent progress reporting and student credential management alongside hands-on K1–K12 PBL instruction.',
    },
    challenge: {
      vi: 'Giáo viên STEM phải viết nhận xét tiến độ chi tiết từng học sinh sau mỗi buổi dạy và quản lý hàng chục tài khoản thực hành, trong khi vẫn giữ nhịp lớp thực hành trực quan.',
      en: 'Authoring thorough individualized parent evaluations after every STEM session and managing lab accounts without slowing down hands-on teaching.',
    },
    solution: {
      vi: 'Xây dựng form tạo nhận xét nhanh tekylognote.vercel.app và trang tra cứu tekyaccount.vercel.app, kết hợp giáo án trực quan (Scratch, Python, Game Design, Robotics) và lộ trình Pascal/DSA 1:1.',
      en: 'Deployed fast structured student-report generator tekylognote.vercel.app and account directory tekyaccount.vercel.app paired with visual STEM lesson plans and 1-on-1 Pascal/DSA coaching.',
    },
    highlights: {
      vi: [
        'Công cụ web thực tế tekylognote.vercel.app & tekyaccount.vercel.app dùng trực tiếp trong công tác giảng dạy.',
        'Đứng lớp giảng dạy Tiểu học – THCS (TEKY), Tin học chính khóa (THPT Hà Huy Tập) & luyện thi 1:1 từ 2021.',
        'Áp dụng dạy học theo dự án (PBL) giúp học sinh tự xây dựng và thuyết trình bảo vệ sản phẩm.',
      ],
      en: [
        'Live Vercel utilities (tekylognote & tekyaccount) actively used to support classroom reporting and operations.',
        'Continuous CS & STEM teaching across Primary, Middle School (TEKY), High School, and 1-on-1 tutoring since 2021.',
        'Project-Based Learning guidance coaching students through product builds and competition pitches.',
      ],
    },
    metrics: [
      { value: { vi: '5+ Năm', en: '5+ Years' }, label: { vi: 'Giảng dạy & Gia sư', en: 'Teaching Span' } },
      { value: 'K1–K12', label: { vi: 'Phạm vi lứa tuổi', en: 'Grade Coverage' } },
      { value: '2 Apps', label: { vi: 'Công cụ lớp học Live', en: 'Live Class Tools' } },
    ],
    links: {
      live: 'https://tekylognote.vercel.app',
      github: 'https://github.com/dctrngg/tekylognote',
    },
  },
  {
    id: 'muc-giay-django',
    index: '07',
    year: '2026',
    category: 'design',
    featured: false,
    plateType: 'editorial-stamp',
    plateLabel: 'MỰC GIẤY',
    plateSub: 'DJANGO 6.1 MTV // HTMX',
    coverImage: null,
    title: {
      vi: 'Mực Giấy — E-Commerce Thiệp & Ấn Phẩm Thủ Công Tối Giản',
      en: 'Muc Giay — Minimalist Stationery & Print E-Commerce',
    },
    summary: {
      vi: 'Website thương mại điện tử phong cách ấn phẩm tối giản (nền trắng #FFFFFF, mực indigo #10066C, viền tem thư đục lỗ, Grid Size Slider & giỏ hàng HTMX slide-over) xây dựng trên Python Django 6.1 MTV.',
      en: 'Minimalist stationery store built in Django 6.1 MTV & HTMX featuring monochrome indigo (#10066C) editorial typography, perforated stamp frames, live Grid Size Slider, and Pillow-generated sample artwork.',
    },
    stack: ['Python Django', 'HTMX', 'Pillow', 'Minimal UI'],
    role: {
      vi: 'Thiết kế UI & Full-stack Django Developer',
      en: 'UI Designer & Full-stack Django Dev',
    },
    timeline: '2026 · Q4',
    client: {
      vi: 'Dự án Nghiên cứu Thương mại Điện tử',
      en: 'E-Commerce Design Study',
    },
    status: {
      vi: 'Hoàn thiện Prototype',
      en: 'Working Prototype',
    },
    overview: {
      vi: 'Kết hợp mỹ học tạp chí – cửa hàng giấy thủ công tối giản với kiến trúc Django MTV chuẩn mực, loại bỏ hoàn toàn các yếu tố rườm rà để tôn vinh tác phẩm in.',
      en: 'Pairs independent stationery editorial aesthetics with clean server-rendered Django MTV architecture and zero-build-step HTMX interactivity.',
    },
    challenge: {
      vi: 'Mang lại trải nghiệm mượt như SPA (đổi số cột lưới trực tiếp, tìm kiếm gợi ý tức thì, thêm giỏ hàng không reload trang) hoàn toàn bằng server templates và xử lý tồn kho an toàn.',
      en: 'Delivering SPA-like cart updates, instant search overlays, and live column-density sliders using pure Django templates while keeping stock transactions race-safe.',
    },
    solution: {
      vi: 'Dùng HTMX hx-swap-oob cập nhật badge và slide-over drawer, giao dịch transaction.atomic() hỗ trợ cả Guest Checkout lẫn VietQR mô phỏng, cùng lệnh seed_data bằng Pillow vẽ 24 mẫu thiệp.',
      en: 'Used HTMX out-of-band swaps for cart state, transaction.atomic() inventory locks supporting Guest Checkout & simulated VietQR, and a Pillow seeder rendering 24 card plates.',
    },
    highlights: {
      vi: [
        'Ngôn ngữ thiết kế ấn phẩm: mực #10066C, nút pill bóng cứng, tem răng cưa & thanh trượt đổi kích thước lưới.',
        'Giỏ hàng HTMX không tải lại trang, tự tính ngưỡng miễn phí vận chuyển & áp mã giảm giá kiểu vé.',
        'Script seed_data dùng Pillow tự sinh 24 ảnh thiệp cùng 6 nghệ sĩ, 8 dịp tặng và 3 kỹ thuật in.',
      ],
      en: [
        'Tactile stationery UI with #10066C indigo ink, hard-offset buttons, perforated badges, and Grid Size Slider.',
        'Zero-reload HTMX drawer cart with live free-shipping threshold calculation and coupon ticket logic.',
        'Automated Pillow management command generating 24 illustrated stationery pieces across 6 artists.',
      ],
    },
    metrics: [
      { value: '24', label: { vi: 'Mẫu thiệp Pillow Seed', en: 'Generated Plates' } },
      { value: 'HTMX', label: { vi: 'Giỏ hàng Slide-over', en: 'Live Cart Swaps' } },
      { value: 'MTV', label: { vi: 'Kiến trúc Django 6.1', en: 'Django 6.1 Arch' } },
    ],
    links: { live: '', github: '' },
  },
  {
    id: 'django-realtime-messenger',
    index: '08',
    year: '2026',
    category: 'engineering',
    featured: false,
    plateType: 'klein-grid',
    plateLabel: 'CHATINGAPP',
    plateSub: 'CHANNELS // WEBSOCKET ASGI',
    coverImage: null,
    title: {
      vi: 'Django Real-Time Messenger — Ứng Dụng Nhắn Tin WebSocket',
      en: 'Django Real-Time Messenger — WebSocket Chat Platform',
    },
    summary: {
      vi: 'Ứng dụng nhắn tin thời gian thực kiến trúc module hóa (accounts, chat, notifications, core) trên Django 5, Channels, Daphne ASGI & Redis Channel Layer, kèm tài liệu hướng dẫn học viên.',
      en: 'Modular real-time WebSocket messaging application built with Django 5, Django Channels, Daphne ASGI, and Redis pub-sub, complete with structured architecture guides for student mentoring.',
    },
    stack: ['Django 5', 'Django Channels', 'Daphne ASGI', 'Redis'],
    role: {
      vi: 'Backend Architect & Mentor',
      en: 'Backend Architect & Mentor',
    },
    timeline: '2026 · Q3',
    client: {
      vi: 'Dự án Mã nguồn mở · Học liệu Backend',
      en: 'Open-Source Backend Project',
    },
    status: {
      vi: 'Public trên GitHub',
      en: 'Public on GitHub',
    },
    overview: {
      vi: 'Xây dựng hệ thống chat thời gian thực chạy trên ASGI server Daphne thay cho WSGI truyền thống, phân tách rành mạch tầng xác thực, phòng chat, thông báo và giao diện web.',
      en: 'Architected an asynchronous ASGI messaging stack separating authentication, real-time room consumers, notifications, and responsive web templates.',
    },
    challenge: {
      vi: 'Vượt qua giới hạn request-response đồng bộ của Django truyền thống để truyền tin nhắn & thông báo hai chiều tức thì, đồng thời giữ mã nguồn đủ trong sáng để học viên nâng cao dễ tiếp cận.',
      en: 'Extending traditional synchronous Django into low-latency bidirectional WebSocket communication while keeping modules clean enough for advanced student study.',
    },
    solution: {
      vi: 'Tích hợp Django Channels + Redis Channel Layer qua Daphne ASGI, tổ chức 4 Django apps độc lập kèm bộ khung định hướng django_messenger_skeleton.md và student_next_steps.md.',
      en: 'Integrated Django Channels with Redis via Daphne ASGI across 4 focused apps, documented with architectural skeleton and extension guides.',
    },
    highlights: {
      vi: [
        'Tách 4 phân hệ rõ ràng: accounts, chat, notifications và core trên nền ASGI Daphne.',
        'Hỗ trợ đồng thời SQLite phát triển nhanh và PostgreSQL/Redis cho môi trường thực tế.',
        'Tài liệu hướng dẫn từng bước phục vụ kèm cặp học viên lập trình Web Python.',
      ],
      en: [
        'Cleanly decoupled accounts, chat, notifications, and core apps powered by Daphne ASGI.',
        'Configured for both zero-setup SQLite dev and production PostgreSQL + Redis channel layers.',
        'Includes step-by-step architectural guides used in Python full-stack tutoring.',
      ],
    },
    metrics: [
      { value: 'ASGI', label: { vi: 'Daphne + Channels', en: 'Daphne + Channels' } },
      { value: '4 Apps', label: { vi: 'Phân hệ Backend', en: 'Backend Modules' } },
      { value: 'WS', label: { vi: 'Giao thức Thời gian thực', en: 'Real-Time Socket' } },
    ],
    links: {
      live: '',
      github: 'https://github.com/dctrngg/ChatingApp',
    },
  },
  {
    id: 'concert-godot-game',
    index: '09',
    year: '2026',
    category: 'gamedev',
    featured: false,
    plateType: 'horology-dial',
    plateLabel: 'CONCERT 2D',
    plateSub: 'GODOT 4.7 // GDSCRIPT & GLSL',
    coverImage: null,
    title: {
      vi: 'Concert Management 2D (Godot 4) & Thử Nghiệm Game Độc Lập',
      en: 'Concert Management 2D (Godot 4) & Indie Prototypes',
    },
    summary: {
      vi: 'Game mô phỏng quản lý sự kiện Pixel Art 2D Top-Down trên Godot Engine 4.7 (cơ chế Crowd Wave, ánh sáng động & shader GLSL), cùng nguyên mẫu chiến đấu WebGL2 TypeScript kiểm thử bằng Vitest.',
      en: 'Top-down 2D pixel-art Concert Management simulation in Godot 4.7 (Crowd Wave dynamics, custom GLSL/CanvasItem shaders), alongside a raw WebGL2 TypeScript arena prototype tested with Vitest.',
    },
    stack: ['Godot 4.7', 'GDScript', 'GLSL Shaders', 'WebGL2 / TS'],
    role: {
      vi: 'Game Designer & Engine Programmer',
      en: 'Game Designer & Engine Programmer',
    },
    timeline: '2026 · Q3–Q4',
    client: {
      vi: 'Nghiên cứu Engine Đa nền tảng',
      en: 'Cross-Engine Game R&D',
    },
    status: {
      vi: 'Public Repo · R&D',
      en: 'Open Source · R&D',
    },
    overview: {
      vi: 'Khám phá nhiều kiến trúc engine song song với Unity: thiết kế game quản lý đêm nhạc trên Godot 4 (sprite 16×32, cơ chế đám đông) và tự viết pipeline render/vật lý thuần WebGL2 + GLSL.',
      en: 'Explored multiple real-time pipelines beyond Unity: building a top-down event simulation in Godot 4 alongside a scratch-built WebGL2 + GLSL TypeScript combat prototype.',
    },
    challenge: {
      vi: 'Mô phỏng phản ứng dây chuyền của đám đông khán giả (Crowd Wave) trong không gian 2D nhiều tác vụ đồng thời, cũng như tự kiểm soát bloom/lighting trực tiếp ở tầng GLSL không qua engine có sẵn.',
      en: 'Simulating reactive crowd wave physics under time-pressured management loops in Godot while mastering low-level GLSL post-processing without a framework in WebGL2.',
    },
    solution: {
      vi: 'Đặc tả kiến trúc đầy đủ trong PROJECT_SPECIFICATION.md & CO_CHE_CROWD_WAVE.md cho Godot 4.7, đồng thời tách simulation thuần TypeScript kiểm thử logic va chạm bằng Vitest cho nguyên mẫu WebGL2.',
      en: 'Authored full system specs for Crowd Wave mechanics in Godot 4.7 and separated deterministic TypeScript physics/combat tests via Vitest in the WebGL2 prototype.',
    },
    highlights: {
      vi: [
        'Cơ chế gameplay quản lý concert 5 phút/màn: phục vụ NPC, xử lý sự cố an ninh & làn sóng khán giả.',
        'Custom CanvasItem/GLSL shaders kết hợp ánh sáng 2D động trên Godot Engine v4.7.',
        'Nguyên mẫu bổ trợ blade-orbit-webgl2 tự viết 10 GLSL shaders & bộ unit test Vitest cho combat/physics.',
      ],
      en: [
        'Timed 5-minute concert stage simulation balancing VIP service, lost-child quests, and security crowd control.',
        'Custom CanvasItem & GLSL shaders with dynamic 2D lighting in Godot Engine v4.7.',
        'Companion scratch WebGL2 engine featuring 10 GLSL shaders and Vitest-verified physics/combat math.',
      ],
    },
    metrics: [
      { value: 'Godot 4', label: { vi: 'Top-down 2D Engine', en: 'Top-down 2D Engine' } },
      { value: '10 GLSL', label: { vi: 'Shaders WebGL2', en: 'WebGL2 Shaders' } },
      { value: 'Vitest', label: { vi: 'Unit Test Physics', en: 'Tested Combat Math' } },
    ],
    links: {
      live: '',
      github: 'https://github.com/dctrngg/concert',
    },
  },
];

export const PROJECTS = RAW_PROJECTS.filter((project) => !project.hidden).map((project, idx) => ({
  ...project,
  index: String(idx + 1).padStart(2, '0'),
}));

export const SERVICES = [
  {
    num: '01',
    title: {
      vi: 'Giảng Dạy & Gia Sư Tin Học / STEM',
      en: 'Teaching & 1-on-1 CS Tutoring',
    },
    format: {
      vi: 'Trường học · Trung tâm · Kèm 1:1',
      en: 'Schools · Centers · 1-on-1',
    },
    summary: {
      vi: 'Nhận hợp tác giảng dạy môn Tin học phổ thông, STEM/Robotics tại trường học – học viện và kèm cặp 1:1 giúp học sinh làm chủ tư duy lập trình.',
      en: 'Available for high-school CS and STEM/Robotics classroom teaching as well as tailored 1-on-1 programming and algorithmic mentorship.',
    },
    deliverables: {
      vi: [
        'Đứng lớp Tin học phổ thông & STEM/STEAM (Scratch, Python, Robotics, Game Design) theo phương pháp dự án (PBL).',
        'Gia sư 1:1 Tin học, luyện tư duy thuật toán (Pascal, Python, DSA) trực tiếp tại Bình Dương hoặc trực tuyến.',
        'Xây dựng giáo án điện tử, học liệu trực quan và công cụ web hỗ trợ thực hành cho học sinh.',
      ],
      en: [
        'Classroom instruction in K1–K12 Informatics & STEM/STEAM (Scratch, Python, Robotics, Game Design) via Project-Based Learning.',
        '1-on-1 CS & algorithmic problem-solving tutoring (Pascal, Python, DSA) remotely or in Binh Duong.',
        'Designing interactive lesson plans, visual aids, and browser-based coding practice tools.',
      ],
    },
    cta: {
      vi: 'Trao đổi hợp tác giảng dạy',
      en: 'Discuss Teaching / Tutoring',
    },
  },
  {
    num: '02',
    title: {
      vi: 'Thiết Kế & Lập Trình Website Trọn Gói',
      en: 'End-to-End Website Development',
    },
    format: {
      vi: 'Theo dự án · 1–3 tuần',
      en: 'Project-Based · 1–3 Weeks',
    },
    summary: {
      vi: 'Nhận thiết kế và xây dựng website hoàn chỉnh từ giao diện đến vận hành — tối ưu thẩm mỹ tối giản, tốc độ tải nhanh và chi phí duy trì thấp.',
      en: 'Designing and engineering complete websites from UI to deployment — built for visual clarity, fast load speed, and low hosting cost.',
    },
    deliverables: {
      vi: [
        'Landing Page sự kiện, giới thiệu sản phẩm, thương hiệu cá nhân hoặc Portfolio chuẩn Desktop & Mobile (0px tràn khung).',
        'Website bán vé / đặt hàng tích hợp thanh toán VietQR (PayOS), phát hành vé QR qua Email & soát vé check-in.',
        'Lập trình bằng React / Vite / Next.js / Django với hiệu ứng mượt mà và triển khai tối ưu chi phí vận hành.',
      ],
      en: [
        'Event landing pages, product storefronts, and personal portfolios crisp on Desktop & Mobile (0px overflow).',
        'Ticketing & checkout websites with automated VietQR (PayOS), QR email passes & gate check-in.',
        'Built cleanly with React / Vite / Next.js / Django and deployed cost-effectively on Vercel or GitHub Pages.',
      ],
    },
    cta: {
      vi: 'Trao đổi dự án website',
      en: 'Discuss a Website Project',
    },
  },
];

export const UI_COPY = {
  nav: [
    { href: '#top', label: { vi: 'Giới thiệu', en: 'Intro' } },
    { href: '#index', label: { vi: 'Hành trình', en: 'Index' } },
    { href: '#work', label: { vi: 'Dự án', en: 'Works' } },
    { href: '#services', label: { vi: 'Hợp tác', en: 'Services' } },
    { href: '#contact', label: { vi: 'Liên hệ', en: 'Contact' } },
  ],
  poster: {
    topbarCvBtn: 'CV (A4)',
    heroMetaLeft: { vi: 'NGUYỄN ĐỨC TRUNG // 10.98° N · 106.65° E', en: 'NGUYEN DUC TRUNG // 10.98° N · 106.65° E' },
    heroLine1: { vi: 'Nguyễn', en: 'Nguyen' },
    heroLine2: { vi: 'Đức Trung.', en: 'Duc Trung.' },
    heroFooterSpec: 'NGUYEN DUC TRUNG // PORTFOLIO',
    heroCol1Title: {
      vi: 'Giáo viên Tin học & STEAM · Kỹ sư Phần mềm · Thiết kế & Game Dev',
      en: 'CS & STEAM Educator · Software Engineer · Design & Game Dev',
    },
    openCvBtn: { vi: 'Mở hồ sơ CV (A4)', en: 'Open Full CV (A4)' },
    viewWorksBtn: { vi: 'Xem dự án tiêu biểu', en: 'Selected Works' },
    indexEyebrow: { vi: '01 // MỤC LỤC HỒ SƠ CÁ NHÂN', en: '01 // PERSONAL MONOGRAPH INDEX' },
    indexLead: {
      vi: 'Cử nhân Kỹ thuật Phần mềm (.NET) ĐH FPT HCM, giảng dạy Tin học & STEM/STEAM bằng phương pháp dự án (PBL), kết hợp thiết kế lưới tối giản và phát triển phần mềm — game độc lập.',
      en: 'FPT University HCMC Software Engineering (.NET) graduate teaching Informatics & STEM/STEAM through Project-Based Learning, unified with Swiss minimalist systems and indie software/game craft.',
    },
    expHeading: { vi: 'I. Kinh nghiệm giảng dạy & kỹ thuật', en: 'I. Teaching & Engineering Experience' },
    credHeading: { vi: 'II. Học vấn, Chứng chỉ & Cộng đồng', en: 'II. Education, Certifications & Community' },
    expandHint: { vi: 'Nhấn từng dòng để xem chi tiết', en: 'Click any row to inspect details' },
    figCaption: { vi: 'FIG. 01 — NGUYỄN ĐỨC TRUNG · B. 2002', en: 'FIG. 01 — NGUYEN DUC TRUNG · B. 2002' },
    dossierHeading: { vi: 'Hồ sơ tóm tắt', en: 'Direct Dossier' },
    contactEyebrow: { vi: '04 // LIÊN HỆ & ĐẶT LỊCH', en: '04 // CONTACT & BOOKING' },
    contactHeadline: {
      vi: 'Cùng xây dựng những sản phẩm rõ ràng & có giá trị.',
      en: 'Let’s build clear, meaningful work together.',
    },
  },
  hero: {
    primaryCta: { vi: 'Mở hồ sơ CV (A4)', en: 'Open Full CV (A4)' },
    printCta: { vi: 'In / Lưu CV PDF (A4)', en: 'Print / Save CV (A4)' },
    secondaryCta: { vi: 'Liên hệ trao đổi', en: 'Get in Touch' },
    dossierHeader: { vi: 'ID // HỒ SƠ ĐỊNH DANH', en: 'ID // PERSONAL DOSSIER' },
    pillarsLabel: { vi: '4 Trụ cột chuyên môn', en: '4 Core Disciplines' },
  },
  cv: {
    eyebrow: { vi: '01 // CURRICULUM VITAE', en: '01 // CURRICULUM VITAE' },
    title: { vi: 'Sơ yếu Lý lịch & Năng lực (CV)', en: 'Curriculum Vitae' },
    sub: {
      vi: 'Toàn bộ thông tin cá nhân, học vấn (THPT Chuyên Hùng Vương, ĐH FPT HCM), kinh nghiệm giảng dạy & lập trình, chứng chỉ Coursera và hoạt động cộng đồng.',
      en: 'Complete profile covering Education (Hung Vuong Gifted, FPT Univ), Teaching & Engineering experience, Coursera Certifications, and Community Leadership.',
    },
    printPdf: { vi: 'In / Lưu CV PDF (A4)', en: 'Print / Save CV PDF (A4)' },
    downloadPdf: { vi: 'Tải CV gốc (.pdf)', en: 'Download Original CV (.pdf)' },
    cvNote: {
      vi: 'Bạn có thể tải file PDF gốc hoặc bấm "In / Lưu CV PDF (A4)" để lưu bản thiết kế lưới Swiss.',
      en: 'Download the original PDF resume or click "Print / Save CV PDF (A4)" for the Swiss Grid edition.',
    },
    labels: {
      dob: { vi: 'Ngày sinh', en: 'Date of Birth' },
      email: 'Email',
      phone: { vi: 'Điện thoại', en: 'Phone' },
      website: 'GitHub',
      address: { vi: 'Địa chỉ', en: 'Address' },
      summaryNum: '01',
      summaryTitle: { vi: 'Tóm tắt & Định hướng', en: 'Career Summary' },
      expNum: '02',
      expTitle: { vi: 'Kinh nghiệm làm việc', en: 'Work Experience' },
      eduNum: '03',
      eduTitle: { vi: 'Học vấn', en: 'Education' },
      skillsNum: '04',
      skillsTitle: { vi: 'Kỹ năng chuyên môn', en: 'Core Skills' },
      certsNum: '05',
      certsTitle: { vi: 'Chứng chỉ', en: 'Certifications' },
      actNum: '06',
      actTitle: { vi: 'Hoạt động cộng đồng', en: 'Activities' },
      langNum: '07',
      langTitle: { vi: 'Ngoại ngữ', en: 'Languages' },
    },
  },
  work: {
    eyebrow: { vi: '02 // SELECTED WORKS', en: '02 // SELECTED WORKS' },
    title: { vi: 'Dự án & Kinh nghiệm tiêu biểu', en: 'Selected Works & Highlights' },
    sub: {
      vi: 'Lọc theo 4 mảng (Giảng dạy, Thiết kế, Lập trình, Game Dev). Nhấn vào từng thẻ để xem Case Study chi tiết.',
      en: 'Filter across 4 disciplines (Teaching, Design, Engineering, Game Dev). Click any card to open its Case Study.',
    },
    readCaseStudy: { vi: 'Xem Case Study', en: 'Read Case Study' },
    inspectPill: { vi: 'CASE STUDY ↗', en: 'CASE STUDY ↗' },
    templateBadge: { vi: 'Ô CHỜ CẬP NHẬT', en: 'UPDATE SLOT' },
    featuredBadge: { vi: 'TIÊU BIỂU', en: 'FEATURED' },
    footHint: {
      vi: 'Toàn bộ dự án thực tế · Mã nguồn công khai tại:',
      en: 'Curated real builds · Public repositories at:',
    },
    countLabel: { vi: 'mục đang hiển thị', en: 'items shown' },
  },
  services: {
    eyebrow: { vi: '03 // HÌNH THỨC HỢP TÁC & BOOKING', en: '03 // SERVICES & COLLABORATION' },
    title: { vi: 'Cơ hội hợp tác giảng dạy & làm website', en: 'Teaching & Website Collaboration' },
    sub: {
      vi: 'Tôi hiện tập trung nhận hợp tác ở 2 mảng chính: giảng dạy / gia sư Tin học – STEM và thiết kế, lập trình website trọn gói.',
      en: 'Currently focused on two collaboration tracks: Informatics / STEM teaching & tutoring, and end-to-end website design and engineering.',
    },
    cta: { vi: 'Trao đổi hợp tác', en: 'Discuss this scope' },
  },
  contact: {
    eyebrow: { vi: '04 // CONTACT & BOOKING', en: '04 // CONTACT & BOOKING' },
    title: { vi: 'Kết nối & Trao đổi công việc', en: 'Contact & Collaboration' },
    sub: {
      vi: 'Mở cửa cho cơ hội giảng dạy Tin học / STEM tại trường học – trung tâm, gia sư lập trình 1:1 và nhận thiết kế – lập trình website theo yêu cầu.',
      en: 'Open to Informatics / STEM teaching opportunities, 1-on-1 coding tutoring, and custom website design & development projects.',
    },
    zaloCta: { vi: 'Nhắn Zalo ngay', en: 'Message on Zalo' },
    copyEmail: { vi: 'Sao chép Email', en: 'Copy Email' },
    copiedEmail: { vi: 'Đã sao chép!', en: 'Copied!' },
    sendEmail: { vi: 'Gửi Email ngay', en: 'Send Email' },
    directNote: {
      vi: 'Liên hệ trực tiếp với Nguyễn Đức Trung',
      en: 'Direct contact — Nguyen Duc Trung',
    },
  },
  drawer: {
    eyebrow: { vi: 'CASE STUDY', en: 'CASE STUDY' },
    copyLink: { vi: 'Chép link', en: 'Copy link' },
    copiedLink: { vi: 'Đã chép', en: 'Copied' },
    templateAlert: {
      vi: 'Ô DỮ LIỆU ĐANG CHỜ BỔ SUNG DEMO. Mở src/data/portfolioData.js để gắn link itch.io / GitHub hoặc ảnh chụp thực tế.',
      en: 'SLOT READY FOR DEMO LINK. Edit src/data/portfolioData.js to attach your live URL, repo, or gameplay screenshots.',
    },
    role: { vi: 'Vai trò', en: 'Role' },
    timeline: { vi: 'Thời gian', en: 'Timeline' },
    category: { vi: 'Lĩnh vực', en: 'Discipline' },
    status: { vi: 'Trạng thái', en: 'Status' },
    overview: { vi: '01 // Tổng quan', en: '01 // Overview' },
    challenge: { vi: '02 // Bài toán đặt ra', en: '02 // The Challenge' },
    solution: { vi: '03 // Giải pháp & Cách làm', en: '03 // Approach & Solution' },
    highlights: { vi: '04 // Điểm nhấn triển khai', en: '04 // Key Highlights' },
    metrics: { vi: '05 // Chỉ số chính', en: '05 // Key Specs' },
    stack: { vi: 'Công nghệ / Công cụ', en: 'Tools & Stack' },
    liveDemo: { vi: 'Xem Live Demo', en: 'Live Demo' },
    sourceCode: { vi: 'Mã nguồn GitHub', en: 'GitHub Repo' },
    prev: { vi: 'Mục trước', en: 'Previous' },
    next: { vi: 'Mục tiếp theo', en: 'Next' },
  },
  footer: {
    builtWith: {
      vi: 'Hồ sơ cá nhân · Hệ thống lưới Swiss Minimalist · Vận hành 0 VNĐ trên GitHub Pages',
      en: 'Personal Portfolio & CV · Swiss Minimalist Grid · Hosted free on GitHub Pages',
    },
    backToTop: { vi: 'Lên đầu trang ↑', en: 'Back to top ↑' },
  },
};
