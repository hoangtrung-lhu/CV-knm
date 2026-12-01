/* ==========================================================================
   PORTFOLIO DATA & BILINGUAL DICTIONARY (VI / EN)
   Hướng dẫn chỉnh sửa nhanh:
   - Thay đường dẫn ảnh dự án / chứng chỉ tại thuộc tính `image` của từng mục.
   - Thay link `demoUrl` và `repoUrl` bằng link deploy & GitHub Repo thực tế.
   ========================================================================== */

window.PORTFOLIO_I18N = {
  vi: {
    'nav.about': 'Giới thiệu',
    'nav.achievements': 'Thành tích',
    'nav.skills': 'Kỹ năng',
    'nav.projects': 'Dự án',
    'nav.showcase': 'Hardware & UI',
    'nav.contact': 'Contact Me',

    'hero.eyebrow': 'HỒ SƠ NĂNG LỰC & CV • 2026',
    'hero.role': 'Full-stack Web Developer & Electronics Maker',
    'hero.edu': 'Đại học Lạc Hồng (LHU) – CNTT & Điện tử (Lớp 25CT112 | MSSV: 125000478)',
    'hero.location': 'Đồng Nai / TP. Hồ Chí Minh',
    'hero.swapBtn': 'Đổi lớp ảnh / Swap Layer',
    'hero.layerReal': 'Lớp trên: Chân dung thật',
    'hero.layerArt': 'Lớp trên: Vẽ chì & Mạch Cybernetic',
    'hero.hint': 'Di chuột hoặc chạm để lộ lớp ảnh bên dưới',
    'hero.statusShort': 'SẴN SÀNG',
    'hero.dobLabel': 'Sinh năm',
    'hero.dobValue': '16/02/2007 – 19 tuổi',
    'hero.phoneLabel': 'SĐT',
    'hero.statusLabel': 'Trạng thái',
    'hero.statusValue': 'Sẵn sàng thực tập / Dự án',
    'hero.scroll': 'Khám phá hồ sơ',

    'about.heading': 'ABOUT & EDUCATION',
    'about.bioTitle': 'GIỚI THIỆU & ĐỊNH HƯỚNG',
    'about.bioText':
      'Đặng Nguyễn Hoàng Trung (sinh ngày 16/02/2007), sinh viên chuyên ngành Công nghệ thông tin & Điện tử tại Đại học Lạc Hồng (LHU), theo đuổi định hướng Full-stack Web Developer & Electronics Maker. Kết hợp tư duy phát triển phần mềm hiện đại (ReactJS, Node.js, AI/RAG, đồ họa 3D) với khả năng thiết kế, chế tạo phần cứng nhúng (ESP32, Arduino, robot tự hành) để tạo ra các sản phẩm công nghệ toàn diện và thực tiễn.',
    'about.coursesLabel': 'MÔN HỌC TRỌNG TÂM',
    'about.course1': 'Hệ quản trị CSDL (DBMS)',
    'about.course2': 'Cấu trúc dữ liệu & Giải thuật (DSA)',
    'about.course3': 'Toán rời rạc (Discrete Mathematics)',
    'about.course4': 'Mạng máy tính',
    'about.course5': 'Lập trình & Thiết kế Web',
    'about.eduTitle': 'THÔNG TIN HỌC VẤN & HỒ SƠ',
    'about.schoolLabel': 'Trường',
    'about.schoolValue': 'Đại học Lạc Hồng (Lac Hong University – LHU), Đồng Nai',
    'about.majorLabel': 'Chuyên ngành',
    'about.majorValue': 'Công nghệ thông tin & Điện tử – Lớp 25CT112',
    'about.studentIdLabel': 'Mã số sinh viên (MSSV)',
    'about.areaLabel': 'Khu vực',
    'about.areaValue': 'Đồng Nai / TP. Hồ Chí Minh',
    'about.focusSoftware': 'Full-stack Web & AI/RAG',
    'about.focusHardware': 'ESP32 / Nhúng & Robotics',

    'achievements.heading': 'ACHIEVEMENTS & ACTIVITIES',
    'achievements.subtitle':
      'Các chứng chỉ khởi nghiệp, cuộc thi học thuật – công nghệ và hoạt động đóng góp cộng đồng.',
    'achievements.viewBtn': 'Xem chi tiết',

    'skills.heading': 'SKILLS',
    'skills.subtitle':
      'Hệ thống kỹ năng kết hợp giữa phát triển phần mềm Full-stack, cơ sở dữ liệu, mạng máy tính và thiết kế mạch nhúng IoT.',

    'projects.heading': 'PROJECTS',
    'projects.filterAll': 'Tất cả',
    'projects.filterWebAi': 'Web & AI',
    'projects.filterEmbedded': 'Embedded & IoT',
    'projects.filterAlgo': 'Thuật toán & Nghiên cứu',
    'projects.detailsBtn': 'DETAILS →',

    'showcase.heading': 'FEATURED SHOWCASE',
    'showcase.novaDesc':
      'Nền tảng thương mại điện tử Full-stack tối ưu trải nghiệm mua sắm hiện đại với React, Vite và Tailwind CSS. Kết hợp Firebase Auth/Firestore, Supabase để đồng bộ dữ liệu thời gian thực và tích hợp quy trình thanh toán tự động qua mã VietQR.',
    'showcase.artTitle': 'ART FIVE DESIGN & GIA SƯ ẢO',
    'showcase.artDesc':
      'Bộ đôi dự án đề cao thẩm mỹ giao diện Dark Mode & hiệu ứng kính mờ Glassmorphism chuẩn pixel-perfect từ Figma: từ trang trưng bày tích hợp robot Cruzr (Art Five Design) đến hệ thống học tập THPT kiến trúc Offline RAG (Gia sư ảo).',
    'showcase.labDesc':
      'Không chỉ dừng ở phần mềm, mọi ý tưởng đều được hiện thực hóa trên bàn mạch thực tế: từ đo kiểm thông lượng Wi-Fi tốc độ cao trên ESP32-S3, chế tạo xe robot tự hành đa cảm biến đến thiết kế hệ thống điều khiển IoT qua trình duyệt.',
    'showcase.lab1Title': 'Benchmark Wi-Fi ESP32-S3 (N16R8)',
    'showcase.lab1Sub': 'Truyền dữ liệu không dây trực tiếp giữa 2 bo mạch',
    'showcase.lab2Title': 'Xe Robot Tự Hành TCRT5000 / HC-SR04',
    'showcase.lab2Sub': 'Dò line 5 kênh, tránh vật cản siêu âm & cầu H L293D',
    'showcase.lab3Title': 'Mạch Điều Khiển Web ESP32 OLED / Relay',
    'showcase.lab3Sub': 'Hiển thị IP trên OLED SH1106 & đóng ngắt Relay qua Web',

    'contact.heading': "LET'S CONNECT",
    'contact.lead':
      'Sẵn sàng trao đổi về cơ hội thực tập, dự án phát triển Web Full-stack, AI ứng dụng hoặc thiết kế giải pháp phần cứng nhúng IoT. Bấm vào bất kỳ thẻ nào bên dưới để sao chép nhanh.',
    'contact.phoneLabel': 'SỐ ĐIỆN THOẠI',
    'contact.locationLabel': 'KHU VỰC',
    'contact.locationValue': 'Đồng Nai / TP. Hồ Chí Minh',
    'contact.copy': 'Sao chép',
    'contact.copiedToast': 'Đã sao chép: ',

    'modal.highlights': 'Điểm nổi bật & Thực hiện',
    'modal.techStack': 'Công nghệ & Công cụ',
    'footer.copy': '© 2026 • Thiết kế tối giản Editorial • Sẵn sàng cho GitHub Pages',
    'footer.top': 'Lên đầu trang'
  },

  en: {
    'nav.about': 'About',
    'nav.achievements': 'Achievements',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.showcase': 'Hardware & UI',
    'nav.contact': 'Contact Me',

    'hero.eyebrow': 'PORTFOLIO & CV • 2026 EDITION',
    'hero.role': 'Full-stack Web Developer & Electronics Maker',
    'hero.edu': 'Lac Hong University (LHU) – IT & Electronics (Class 25CT112 | ID: 125000478)',
    'hero.location': 'Dong Nai / Ho Chi Minh City',
    'hero.swapBtn': 'Swap Layer / Đổi lớp ảnh',
    'hero.layerReal': 'Top layer: Real Portrait',
    'hero.layerArt': 'Top layer: Cybernetic Sketch',
    'hero.hint': 'Hover or drag across portrait to reveal the layer beneath',
    'hero.statusShort': 'AVAILABLE',
    'hero.dobLabel': 'Born',
    'hero.dobValue': '16/02/2007 – 19 yrs',
    'hero.phoneLabel': 'Phone',
    'hero.statusLabel': 'Status',
    'hero.statusValue': 'Open for Internship / Projects',
    'hero.scroll': 'Explore Profile',

    'about.heading': 'ABOUT & EDUCATION',
    'about.bioTitle': 'INTRODUCTION & DIRECTION',
    'about.bioText':
      'Dang Nguyen Hoang Trung (born 16/02/2007) is an Information Technology & Electronics student at Lac Hong University (LHU), pursuing a dual track as a Full-stack Web Developer & Electronics Maker. Combining modern software engineering (ReactJS, Node.js, AI/RAG, 3D web graphics) with hands-on embedded hardware prototyping (ESP32, Arduino, autonomous robotics) to deliver complete, practical technology products.',
    'about.coursesLabel': 'CORE COURSEWORK',
    'about.course1': 'Database Management Systems (DBMS)',
    'about.course2': 'Data Structures & Algorithms (DSA)',
    'about.course3': 'Discrete Mathematics',
    'about.course4': 'Computer Networks',
    'about.course5': 'Web Programming & Design',
    'about.eduTitle': 'EDUCATION & ACADEMIC PROFILE',
    'about.schoolLabel': 'University',
    'about.schoolValue': 'Lac Hong University (LHU), Dong Nai, Vietnam',
    'about.majorLabel': 'Major & Class',
    'about.majorValue': 'Information Technology & Electronics – Class 25CT112',
    'about.studentIdLabel': 'Student ID (MSSV)',
    'about.areaLabel': 'Location',
    'about.areaValue': 'Dong Nai / Ho Chi Minh City',
    'about.focusSoftware': 'Full-stack Web & AI/RAG',
    'about.focusHardware': 'ESP32 / Embedded & Robotics',

    'achievements.heading': 'ACHIEVEMENTS & ACTIVITIES',
    'achievements.subtitle':
      'Startup innovation credentials, technology competitions, and community service initiatives.',
    'achievements.viewBtn': 'View Details',

    'skills.heading': 'SKILLS',
    'skills.subtitle':
      'A multidisciplinary toolkit spanning Full-stack web engineering, databases, networking, and embedded IoT prototyping.',

    'projects.heading': 'PROJECTS',
    'projects.filterAll': 'All',
    'projects.filterWebAi': 'Web & AI',
    'projects.filterEmbedded': 'Embedded & IoT',
    'projects.filterAlgo': 'Algorithms & Research',
    'projects.detailsBtn': 'DETAILS →',

    'showcase.heading': 'FEATURED SHOWCASE',
    'showcase.novaDesc':
      'A full-stack e-commerce platform engineered with React, Vite, and Tailwind CSS. Powered by Firebase Auth/Firestore and Supabase for real-time data synchronization alongside automated VietQR checkout.',
    'showcase.artTitle': 'ART FIVE DESIGN & VIRTUAL TUTOR',
    'showcase.artDesc':
      'A showcase pairing refined Dark Mode & Glassmorphism aesthetics crafted pixel-perfect from Figma: featuring Cruzr robot integration (Art Five Design) and an Offline RAG high-school study assistant (Virtual Tutor).',
    'showcase.labDesc':
      'Every concept goes beyond the screen onto real breadboards and chassis: from >110 Mbps ESP32-S3 Wi-Fi throughput benchmarks and multi-sensor autonomous robots to zero-app browser-controlled IoT relays.',
    'showcase.lab1Title': 'ESP32-S3 (N16R8) Wi-Fi Benchmark',
    'showcase.lab1Sub': 'Direct board-to-board high-speed wireless transmission',
    'showcase.lab2Title': 'Autonomous Robot TCRT5000 / HC-SR04',
    'showcase.lab2Sub': '5-channel IR line tracking, ultrasonic avoidance & L293D',
    'showcase.lab3Title': 'ESP32 Web Control OLED / Relay',
    'showcase.lab3Sub': 'Local IP display on SH1106 OLED & browser relay switching',

    'contact.heading': "LET'S CONNECT",
    'contact.lead':
      'Open to internships, Full-stack Web & AI builds, and embedded IoT collaborations. Click any card below to copy instantly.',
    'contact.phoneLabel': 'PHONE',
    'contact.locationLabel': 'REGION',
    'contact.locationValue': 'Dong Nai / Ho Chi Minh City',
    'contact.copy': 'Copy',
    'contact.copiedToast': 'Copied: ',

    'modal.highlights': 'Key Highlights & Execution',
    'modal.techStack': 'Technologies & Tools',
    'footer.copy': '© 2026 • Minimalist Editorial Portfolio • Ready for GitHub Pages',
    'footer.top': 'Back to Top'
  }
};

/* ==========================================================================
   ACHIEVEMENTS & ACTIVITIES DATA (4 Cards)
   Thay đường dẫn `image` bằng ảnh chứng chỉ / ảnh hoạt động thực tế của bạn.
   ========================================================================== */
window.ACHIEVEMENTS_DATA = [
  {
    id: 'asu-venturex',
    time: '05/2026',
    image: 'assets/images/ach-asu.svg', // Thay bằng ảnh chứng chỉ ASU VentureX thực tế nếu có
    category: { vi: 'CHỨNG CHỈ KHỞI NGHIỆP', en: 'STARTUP CERTIFICATE' },
    title: {
      vi: 'CHỨNG CHỈ KHỞI NGHIỆP ASU VENTUREX STARTUP CERTIFICATE PROGRAM',
      en: 'ASU VENTUREX STARTUP CERTIFICATE PROGRAM'
    },
    desc: {
      vi: 'Hoàn thành khóa học về Quản trị Đổi mới sáng tạo (Innovation Management) và mô hình 7 Cs.',
      en: 'Completed the VentureX program on Innovation Management and the 7 Cs entrepreneurial framework.'
    },
    highlights: {
      vi: [
        'Nắm vững tư duy Quản trị Đổi mới sáng tạo (Innovation Management) trong xây dựng sản phẩm công nghệ.',
        'Áp dụng mô hình 7 Cs để đánh giá vấn đề thực tế, định vị giải pháp và giá trị cốt lõi cho người dùng.',
        'Xây dựng tư duy kết hợp giữa kỹ thuật lập trình/phần cứng với bài toán thị trường.'
      ],
      en: [
        'Mastered Innovation Management fundamentals for technology-driven product development.',
        'Applied the 7 Cs framework to validate real-world pain points and user value propositions.',
        'Bridged technical engineering skills with startup product thinking.'
      ]
    },
    tags: ['Innovation Management', '7 Cs Framework', 'ASU VentureX'],
    demoUrl: '',
    repoUrl: ''
  },
  {
    id: 'hackathon-2026',
    time: '05/2026',
    image: 'assets/images/ach-hackathon.svg', // Thay bằng ảnh Hackathon Universe of Knowledge 2030
    category: { vi: 'CUỘC THI HACKATHON', en: 'HACKATHON COMPETITION' },
    title: {
      vi: 'HACKATHON 2026 – UNIVERSE OF KNOWLEDGE 2030 (LHU)',
      en: 'HACKATHON 2026 – UNIVERSE OF KNOWLEDGE 2030 (LHU)'
    },
    desc: {
      vi: 'Phối hợp nhóm lên ý tưởng và xây dựng sản phẩm công nghệ thực tế trong thời gian ngắn dưới áp lực cao (đề tài Sắc Việt).',
      en: 'Collaborated in a fast-paced hackathon team to ideate and build a working tech prototype under tight deadlines (Sac Viet project).'
    },
    highlights: {
      vi: [
        'Phát triển đề tài "Sắc Việt" – Nền tảng Web AI hỗ trợ bảo tồn tri thức và bản sắc văn hóa dân tộc.',
        'Thiết kế giao diện, tích hợp luồng AI và hoàn thiện bản demo hoạt động ngay trong khuôn khổ cuộc thi tại LHU.',
        'Rèn luyện khả năng phân chia công việc, xử lý sự cố nhanh và thuyết trình sản phẩm.'
      ],
      en: [
        'Built "Sac Viet" — an AI-assisted web platform preserving Vietnamese cultural heritage and knowledge.',
        'Delivered UI architecture, AI workflow integration, and a live working prototype within competition hours at LHU.',
        'Strengthened rapid prototyping, teamwork, and technical pitching under pressure.'
      ]
    },
    tags: ['Hackathon', 'LHU', 'Sắc Việt', 'Web & AI'],
    demoUrl: '',
    repoUrl: 'https://github.com/hoangtrung-lhu'
  },
  {
    id: 'ic-project-2027',
    time: '2027',
    image: 'assets/images/ach-icproject.svg', // Thay bằng ảnh đội thi Badass / IC Project 2027
    category: { vi: 'CUỘC THI CÔNG NGHỆ', en: 'ENGINEERING COMPETITION' },
    title: {
      vi: 'CUỘC THI IC PROJECT 2027',
      en: 'IC PROJECT 2027 COMPETITION'
    },
    desc: {
      vi: 'Thành viên đội thi "Badass", tham gia nghiên cứu và phát triển sản phẩm công nghệ.',
      en: 'Core member of team "Badass", researching and engineering an applied technology product.'
    },
    highlights: {
      vi: [
        'Đồng hành cùng đội thi "Badass" trong giai đoạn nghiên cứu đề tài và thiết kế kiến trúc hệ thống.',
        'Đóng góp chuyên môn kết hợp giữa lập trình phần mềm và giải pháp điện tử/IoT.',
        'Chuẩn bị tài liệu kỹ thuật, mô hình thử nghiệm và kiểm chứng hiệu năng.'
      ],
      en: [
        'Collaborating with team "Badass" on concept research and end-to-end system architecture.',
        'Contributing cross-disciplinary expertise across software development and embedded electronics.',
        'Preparing technical specifications, prototype builds, and validation benchmarks.'
      ]
    },
    tags: ['Team Badass', 'R&D', 'Hardware & Software'],
    demoUrl: '',
    repoUrl: ''
  },
  {
    id: 'community-dong-nai',
    time: '10/2026 – 11/2026',
    image: 'assets/images/ach-community.svg', // Thay bằng ảnh hoạt động cộng đồng tại Công an TP. Đồng Nai
    category: { vi: 'CÔNG TÁC SINH VIÊN & CỘNG ĐỒNG', en: 'COMMUNITY SERVICE' },
    title: {
      vi: 'HOẠT ĐỘNG CÔNG TÁC SINH VIÊN & CỘNG ĐỒNG',
      en: 'STUDENT AFFAIRS & COMMUNITY VOLUNTEERING'
    },
    desc: {
      vi: 'Tham gia đợt hỗ trợ sắp xếp hồ sơ do Phòng Công tác Sinh viên tổ chức tại trụ sở Công an TP. Đồng Nai.',
      en: 'Participated in the official records organization campaign hosted by LHU Student Affairs at Dong Nai City Police HQ.'
    },
    highlights: {
      vi: [
        'Phối hợp cùng đoàn sinh viên Đại học Lạc Hồng hỗ trợ phân loại, rà soát và sắp xếp hồ sơ khoa học.',
        'Đảm bảo tính cẩn trọng, bảo mật và kỷ luật cao khi làm việc tại cơ quan hành chính công.',
        'Thể hiện tinh thần trách nhiệm xã hội và tác phong chuyên nghiệp của sinh viên LHU.'
      ],
      en: [
        'Worked alongside LHU student volunteers to sort, verify, and catalog official administrative files.',
        'Maintained strict accuracy, confidentiality, and discipline in a public-sector environment.',
        'Demonstrated civic responsibility and collaborative teamwork.'
      ]
    },
    tags: ['LHU Student Affairs', 'Đồng Nai', 'Community'],
    demoUrl: '',
    repoUrl: ''
  }
];

/* ==========================================================================
   SKILLS BENTO GRID DATA (6 Groups)
   ========================================================================== */
window.SKILLS_DATA = [
  {
    id: 'frontend',
    image: 'assets/images/skill-frontend.svg',
    icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>`,
    title: { vi: 'FRONTEND & UI/UX', en: 'FRONTEND & UI/UX' },
    items: [
      'ReactJS',
      'Vite',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Figma (pixel-perfect)',
      'Dark Mode & Glassmorphism',
      'HTML5 Canvas',
      'Three.js',
      'Web Serial API'
    ]
  },
  {
    id: 'backend',
    image: 'assets/images/skill-backend.svg',
    icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    title: { vi: 'BACKEND & NGÔN NGỮ', en: 'BACKEND & LANGUAGES' },
    items: ['Node.js', 'Express', 'Python', 'C#']
  },
  {
    id: 'database',
    image: 'assets/images/skill-database.svg',
    icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
    title: { vi: 'CƠ SỞ DỮ LIỆU (DATABASE)', en: 'DATABASES' },
    items: [
      'Microsoft SQL Server 2014 (SSMS, ERD, T-SQL)',
      'MySQL',
      'Firebase (Auth, Firestore)',
      'Supabase'
    ]
  },
  {
    id: 'embedded',
    image: 'assets/images/skill-embedded.svg',
    icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v5M15 1v5M9 18v5M15 18v5M1 9h5M1 15h5M18 9h5M18 15h5"/></svg>`,
    title: { vi: 'PHẦN CỨNG & NHÚNG (EMBEDDED / IOT)', en: 'EMBEDDED HARDWARE & IOT' },
    items: [
      'ESP32',
      'ESP32-S3 (N16R8 – 16MB Flash, 8MB PSRAM)',
      'ESP32-C3',
      'Arduino Uno',
      'OLED SH1106',
      'Module Relay',
      'TCRT5000 (5 kênh)',
      'HC-SR04 (Siêu âm)',
      'L293D Motor Shield'
    ]
  },
  {
    id: 'network',
    image: 'assets/images/skill-network.svg',
    icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M10.8 7.2 6.2 16.8M13.2 7.2l4.6 9.6M7.5 19h9"/></svg>`,
    title: { vi: 'MẠNG MÁY TÍNH & TƯ DUY LOGIC', en: 'NETWORKING & LOGIC' },
    items: [
      'Cisco Packet Tracer',
      'Wireshark (Routing & IP Subnetting)',
      'Cấu trúc dữ liệu & Giải thuật (DSA)',
      'Toán rời rạc (kèm xử lý Excel)'
    ]
  },
  {
    id: 'tools',
    image: 'assets/images/skill-tools.svg',
    icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    title: { vi: 'CÔNG CỤ PHÁT TRIỂN', en: 'DEVELOPMENT TOOLS' },
    items: ['Visual Studio Code', 'Arduino IDE', 'Git / GitHub']
  }
];

/* ==========================================================================
   PROJECTS DATA (9 Projects + Filter Categories + Modal Details)
   Filter categories: 'web-ai' | 'embedded-iot' | 'algo-research'
   ========================================================================== */
window.PROJECTS_DATA = [
  {
    id: 'nova-store',
    category: 'web-ai',
    categoryLabel: { vi: 'Web & AI', en: 'Web & AI' },
    time: '10/2026 – 11/2026',
    image: 'assets/images/proj-nova-store.jpg', // Ảnh showcase NOVA STORE + VietQR
    title: {
      vi: 'NOVA STORE (NOVA SHOP)',
      en: 'NOVA STORE (NOVA SHOP)'
    },
    desc: {
      vi: 'Nền tảng thương mại điện tử Full-stack xây dựng bằng React, Vite, Tailwind CSS, kết hợp Firebase Auth/Firestore, Supabase và tích hợp thanh toán tự động qua VietQR.',
      en: 'Full-stack e-commerce platform built with React, Vite, and Tailwind CSS, backed by Firebase Auth/Firestore, Supabase, and automated VietQR payment integration.'
    },
    highlights: {
      vi: [
        'Kiến trúc SPA mượt mà với React, Vite và Tailwind CSS tối ưu tốc độ tải trang.',
        'Xác thực người dùng và quản lý giỏ hàng / đơn hàng thời gian thực bằng Firebase Auth, Firestore và Supabase.',
        'Tích hợp tạo mã VietQR tự động theo giá trị đơn hàng và đối soát trạng thái thanh toán.'
      ],
      en: [
        'Responsive SPA built with React, Vite, and Tailwind CSS for fast storefronts.',
        'Real-time authentication, cart, and order management powered by Firebase Auth/Firestore and Supabase.',
        'Automated dynamic VietQR payment generation and order confirmation workflow.'
      ]
    },
    tags: ['React', 'Vite', 'Tailwind CSS', 'Firebase', 'Supabase', 'VietQR'],
    demoUrl: 'https://github.com/hoangtrung-lhu', // Cập nhật link Live Demo của bạn
    repoUrl: 'https://github.com/hoangtrung-lhu'  // Cập nhật link Repo GitHub của bạn
  },
  {
    id: 'dijkstra-astar',
    category: 'algo-research',
    categoryLabel: { vi: 'Thuật toán & Nghiên cứu', en: 'Algorithms & Research' },
    time: '10/2026 – 11/2026',
    image: 'assets/images/proj-dijkstra.svg', // Thay bằng screenshot đồ án Dijkstra & A*
    title: {
      vi: 'MÔ PHỎNG THUẬT TOÁN DIJKSTRA & A*',
      en: 'DIJKSTRA & A* PATHFINDING VISUALIZER'
    },
    desc: {
      vi: 'Đồ án môn Cấu trúc dữ liệu & Giải thuật; ứng dụng web tương tác viết bằng Python giúp trực quan hóa và so sánh hiệu năng giữa Dijkstra và A* trên đồ thị bản đồ thành phố quy mô lên đến 50.000 nút (nodes).',
      en: 'DSA course project; interactive Python web application visualizing and benchmarking Dijkstra vs. A* pathfinding across city-scale road graphs up to 50,000 nodes.'
    },
    highlights: {
      vi: [
        'Triển khai và tối ưu hàng đợi ưu tiên cho đồ thị thành phố lớn tới 50.000 nút (nodes).',
        'So sánh trực tiếp số nút đã duyệt, thời gian thực thi (ms) và độ dài đường đi giữa Dijkstra và A* (Heuristic).',
        'Giao diện web trực quan hóa quá trình loang tìm đường theo từng bước.'
      ],
      en: [
        'Engineered priority-queue graph traversal handling city networks up to 50,000 nodes.',
        'Side-by-side metrics comparing visited nodes, execution latency (ms), and path optimality between Dijkstra and A*.',
        'Interactive step-by-step pathfinding visualization directly in the browser.'
      ]
    },
    tags: ['Python', 'DSA', 'Dijkstra', 'A* Heuristic', '50k Nodes Graph'],
    demoUrl: 'https://github.com/hoangtrung-lhu',
    repoUrl: 'https://github.com/hoangtrung-lhu'
  },
  {
    id: 'esp32-s3-benchmark',
    category: 'embedded-iot',
    categoryLabel: { vi: 'Embedded & IoT', en: 'Embedded & IoT' },
    time: '09/2026',
    image: 'assets/images/proj-esp32-s3.svg', // Thay bằng ảnh đo Benchmark ESP32-S3 thực tế
    title: {
      vi: 'BENCHMARK WI-FI 2.4GHZ TỐC ĐỘ CAO TRÊN ESP32-S3',
      en: 'HIGH-SPEED 2.4GHZ WI-FI BENCHMARK ON ESP32-S3'
    },
    desc: {
      vi: 'Thử nghiệm và đo kiểm truyền dữ liệu không dây trực tiếp giữa hai bo mạch ESP32-S3, đạt tốc độ thông lượng trên 110 Mbps.',
      en: 'Experimental direct wireless throughput testing between two ESP32-S3 boards, achieving sustained speeds exceeding 110 Mbps.'
    },
    highlights: {
      vi: [
        'Cấu hình truyền nhận trực tiếp trên cặp vi điều khiển ESP32-S3 (N16R8 – 16MB Flash, 8MB PSRAM).',
        'Tinh chỉnh kích thước buffer, TCP/UDP socket và tối ưu tác vụ FreeRTOS trên nhân kép.',
        'Đạt mức thông lượng thực nghiệm vượt ngưỡng 110 Mbps trên băng tần 2.4GHz.'
      ],
      en: [
        'Configured direct board-to-board wireless links on dual ESP32-S3 (N16R8) modules.',
        'Tuned packet buffer sizing, socket parameters, and dual-core FreeRTOS task pinning.',
        'Measured sustained 2.4GHz throughput exceeding 110 Mbps.'
      ]
    },
    tags: ['ESP32-S3 N16R8', 'Wi-Fi 2.4GHz', 'FreeRTOS', '>110 Mbps', 'C/C++'],
    demoUrl: '',
    repoUrl: 'https://github.com/hoangtrung-lhu'
  },
  {
    id: 'sac-viet',
    category: 'web-ai',
    categoryLabel: { vi: 'Web & AI', en: 'Web & AI' },
    time: '05/2026',
    image: 'assets/images/proj-sac-viet.svg', // Thay bằng screenshot Sắc Việt
    title: {
      vi: 'SẮC VIỆT – NỀN TẢNG WEB AI BẢO TỒN VĂN HÓA',
      en: 'SAC VIET – AI WEB PLATFORM FOR CULTURAL HERITAGE'
    },
    desc: {
      vi: 'Đề tài dự thi Universe of Knowledge 2030 (LHU), nghiên cứu ứng dụng AI vào việc bảo tồn tri thức và văn hóa dân tộc.',
      en: 'Competition entry for Universe of Knowledge 2030 (LHU), applying AI to preserve and showcase Vietnamese cultural heritage.'
    },
    highlights: {
      vi: [
        'Phát triển trong khuôn khổ Hackathon 2026 – Universe of Knowledge 2030 tại Đại học Lạc Hồng.',
        'Ứng dụng AI hỗ trợ tra cứu, kể chuyện và số hóa tư liệu di sản văn hóa Việt Nam.',
        'Giao diện web hiện đại, dễ tiếp cận cho thế hệ trẻ tìm hiểu lịch sử – truyền thống.'
      ],
      en: [
        'Created for Hackathon 2026 – Universe of Knowledge 2030 at Lac Hong University.',
        'Integrated AI-driven search and storytelling around Vietnamese heritage archives.',
        'Accessible editorial web experience designed to engage young learners.'
      ]
    },
    tags: ['Web AI', 'Cultural Tech', 'Hackathon 2026', 'LHU'],
    demoUrl: 'https://github.com/hoangtrung-lhu',
    repoUrl: 'https://github.com/hoangtrung-lhu'
  },
  {
    id: 'gia-su-ao',
    category: 'web-ai',
    categoryLabel: { vi: 'Web & AI', en: 'Web & AI' },
    time: '05/2026',
    image: 'assets/images/proj-gia-su.svg', // Thay bằng screenshot Gia sư ảo
    title: {
      vi: 'GIA SƯ ẢO – HỆ THỐNG HỌC TẬP OFFLINE RAG',
      en: 'VIRTUAL TUTOR – OFFLINE RAG LEARNING SYSTEM'
    },
    desc: {
      vi: 'Hệ thống hỗ trợ học tập cho các môn chương trình THPT áp dụng kiến trúc Offline RAG với giao diện Glassmorphism hiện đại.',
      en: 'High-school study assistant built on an Offline RAG (Retrieval-Augmented Generation) architecture with a sleek Glassmorphism UI.'
    },
    highlights: {
      vi: [
        'Áp dụng kiến trúc Offline RAG giúp truy xuất tài liệu giáo khoa chính xác và hoạt động không phụ thuộc Internet.',
        'Hỗ trợ hỏi đáp kiến thức theo từng môn học chương trình THPT kèm trích dẫn ngữ cảnh.',
        'Giao diện Dark Mode & Glassmorphism tinh gọn, tập trung vào khả năng đọc và tương tác.'
      ],
      en: [
        'Offline RAG pipeline retrieving verified textbook context locally without cloud dependency.',
        'Subject-focused Q&A tailored to high-school curricula with grounded citations.',
        'Clean Dark Mode & Glassmorphism interface optimized for focused study sessions.'
      ]
    },
    tags: ['Offline RAG', 'Python', 'AI Tutor', 'Glassmorphism', 'UI/UX'],
    demoUrl: 'https://github.com/hoangtrung-lhu',
    repoUrl: 'https://github.com/hoangtrung-lhu'
  },
  {
    id: 'art-five-design',
    category: 'web-ai',
    categoryLabel: { vi: 'Web & AI', en: 'Web & AI' },
    time: '2026',
    image: 'assets/images/proj-art-five.svg', // Thay bằng screenshot Art Five Design
    title: {
      vi: 'ART FIVE DESIGN',
      en: 'ART FIVE DESIGN'
    },
    desc: {
      vi: 'Dự án web theo phong cách Dark Mode & Glassmorphism, tích hợp hình ảnh robot Cruzr, lập trình chuẩn pixel-perfect từ bản thiết kế Figma.',
      en: 'Dark Mode & Glassmorphism web experience featuring Cruzr robot integration, engineered pixel-perfect from Figma specifications.'
    },
    highlights: {
      vi: [
        'Chuyển đổi thiết kế từ Figma sang HTML5/CSS3/JS chuẩn xác từng chi tiết pixel-perfect.',
        'Kết hợp hiệu ứng ánh sáng nền tối, thẻ kính mờ Glassmorphism và bố cục giới thiệu robot Cruzr ấn tượng.',
        'Tối ưu responsive trên nhiều kích thước màn hình và hiệu năng render mượt mà.'
      ],
      en: [
        'Converted complex Figma layouts into pixel-perfect responsive frontend code.',
        'Blended Dark Mode lighting, layered Glassmorphism cards, and Cruzr robotics visuals.',
        'Smooth transitions and clean semantic CSS architecture.'
      ]
    },
    tags: ['Figma', 'Pixel-Perfect', 'Dark Mode', 'Glassmorphism', 'Cruzr Robot'],
    demoUrl: 'https://github.com/hoangtrung-lhu',
    repoUrl: 'https://github.com/hoangtrung-lhu'
  },
  {
    id: 'autonomous-robot',
    category: 'embedded-iot',
    categoryLabel: { vi: 'Embedded & IoT', en: 'Embedded & IoT' },
    time: '11/2025 – 06/2026',
    image: 'assets/images/proj-robot-car.svg', // Thay bằng ảnh xe robot tự hành thực tế
    title: {
      vi: 'XE ROBOT TỰ HÀNH DÒ LINE & TRÁNH VẬT CẢN',
      en: 'AUTONOMOUS LINE-FOLLOWING & OBSTACLE-AVOIDING ROBOT'
    },
    desc: {
      vi: 'Thiết kế, lắp ráp và lập trình xe robot tự hành sử dụng cảm biến hồng ngoại TCRT5000 5 kênh, cảm biến siêu âm HC-SR04 và mạch cầu H L293D.',
      en: 'Designed, assembled, and programmed an autonomous robot using a 5-channel TCRT5000 IR array, HC-SR04 ultrasonic sensor, and L293D motor shield.'
    },
    highlights: {
      vi: [
        'Đọc và xử lý tín hiệu mảng cảm biến hồng ngoại TCRT5000 5 kênh để bám vạch ổn định ở các khúc cua gắt.',
        'Kết hợp cảm biến siêu âm HC-SR04 đo khoảng cách thời gian thực để dừng hoặc chuyển hướng tránh vật cản.',
        'Điều khiển tốc độ và chiều quay động cơ DC qua mạch cầu H L293D Motor Shield trên Arduino Uno.'
      ],
      en: [
        'Processed 5-channel TCRT5000 infrared sensor readings for smooth line tracking through tight turns.',
        'Integrated HC-SR04 ultrasonic ranging for real-time obstacle detection and avoidance.',
        'Controlled dual/quad DC motors via PWM using the L293D Motor Shield and Arduino Uno.'
      ]
    },
    tags: ['Arduino Uno', 'TCRT5000 5-CH', 'HC-SR04', 'L293D Shield', 'Robotics'],
    demoUrl: '',
    repoUrl: 'https://github.com/hoangtrung-lhu'
  },
  {
    id: 'esp32-iot-web',
    category: 'embedded-iot',
    categoryLabel: { vi: 'Embedded & IoT', en: 'Embedded & IoT' },
    time: '04/2026',
    image: 'assets/images/lab-iot-oled.jpg', // Ảnh workbench thực tế mẫu
    title: {
      vi: 'HỆ THỐNG IOT NHÚNG ĐIỀU KHIỂN QUA WEB ESP32 WI-FI',
      en: 'ESP32 WI-FI EMBEDDED IOT WEB CONTROL SYSTEM'
    },
    desc: {
      vi: 'Xây dựng sơ đồ đi dây và lập trình mạch ESP32/Arduino kết hợp màn hình OLED SH1106 và Relay; cho phép kết nối và điều khiển trực tiếp qua địa chỉ IP hiển thị trên màn hình thiết bị mà không cần cài app.',
      en: 'Wired and programmed an ESP32/Arduino controller with an SH1106 OLED display and Relay module; enables zero-app browser control directly via the local IP shown on the screen.'
    },
    highlights: {
      vi: [
        'Thiết kế sơ đồ đi dây phần cứng chuẩn xác giữa ESP32, màn hình OLED SH1106 (I2C) và module Relay.',
        'Nhúng Web Server trực tiếp trên ESP32: thiết bị tự hiển thị trạng thái Wi-Fi & địa chỉ IP cục bộ lên màn hình OLED.',
        'Điều khiển đóng/ngắt tải qua trình duyệt điện thoại hoặc máy tính mà không cần cài đặt ứng dụng di động.'
      ],
      en: [
        'Designed hardware wiring integrating ESP32, I2C SH1106 OLED display, and Relay driver module.',
        'Hosted an embedded HTTP Web Server on ESP32, printing live Wi-Fi status and IP directly to OLED.',
        'Zero-app instant control from any mobile or desktop web browser on the local network.'
      ]
    },
    tags: ['ESP32', 'Arduino', 'OLED SH1106', 'Relay', 'Embedded Web Server'],
    demoUrl: '',
    repoUrl: 'https://github.com/hoangtrung-lhu'
  },
  {
    id: 'github-web-research',
    category: 'algo-research',
    categoryLabel: { vi: 'Thuật toán & Nghiên cứu', en: 'Algorithms & Research' },
    time: '2025 – 2026',
    image: 'assets/images/proj-github-more.svg', // Thay bằng ảnh tổng hợp GitHub projects
    title: {
      vi: 'CÁC DỰ ÁN WEB & NGHIÊN CỨU KHÁC TRÊN GITHUB (@HOANGTRUNG-LHU)',
      en: 'OTHER WEB & GRAPHICS RESEARCH PROJECTS (@HOANGTRUNG-LHU)'
    },
    desc: {
      vi: 'Hệ thống truy xuất hóa đơn điện (Truyxuathoadondien), các dự án thiết kế web theo cấu trúc (TKWtheocautruc, TKWeb, thicuoikythietkeweb) và nghiên cứu cơ chế game web 2D/3D (MOBA prototype) bằng HTML5 Canvas và Three.js.',
      en: 'Electricity bill lookup system (Truyxuathoadondien), structured web design builds (TKWtheocautruc, TKWeb, thicuoikythietkeweb), and 2D/3D browser game mechanics research (MOBA prototype) with HTML5 Canvas and Three.js.'
    },
    highlights: {
      vi: [
        'Truyxuathoadondien: Hệ thống tra cứu và xử lý dữ liệu hóa đơn điện trực quan.',
        'TKWtheocautruc, TKWeb & thicuoikythietkeweb: Chuỗi dự án thực hành bố cục web ngữ nghĩa, CSS Grid/Flexbox chuẩn mực.',
        'MOBA Prototype: Nghiên cứu vòng lặp game (game loop), va chạm và render 2D/3D bằng HTML5 Canvas & Three.js.'
      ],
      en: [
        'Truyxuathoadondien: Web interface for querying and managing electricity billing records.',
        'TKWtheocautruc, TKWeb & thicuoikythietkeweb: Structured semantic HTML/CSS layout architectures.',
        'MOBA Prototype: Real-time game loop, collision mechanics, and 2D/3D rendering via HTML5 Canvas & Three.js.'
      ]
    },
    tags: ['HTML5 Canvas', 'Three.js', 'Web Design', 'MOBA Prototype', 'GitHub'],
    demoUrl: 'https://github.com/hoangtrung-lhu',
    repoUrl: 'https://github.com/hoangtrung-lhu'
  }
];
