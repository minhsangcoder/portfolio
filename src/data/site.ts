// Toàn bộ nội dung có thể chỉnh sửa nằm ở đây.
// Mỗi chuỗi song ngữ có dạng { vi, en }.

export type L = { vi: string; en: string };

export const profile = {
  name: 'Nguyễn Minh Sang',
  alias: 'MSang',
  handle: 'MSang',
  roles: { vi: 'Web Developer · Game Designer', en: 'Web Developer · Game Designer' } as L,
  school: { vi: 'Kỹ thuật phần mềm, Đại học Phenikaa (2023–2027)', en: 'Software Engineering, Phenikaa University (2023–2027)' } as L,
  location: { vi: 'Hà Nội, Việt Nam', en: 'Hanoi, Vietnam' } as L,
  current: { vi: 'Thực tập Game Dev tại Dream Studio Team VN', en: 'Game dev intern at Dream Studio Team VN' } as L,
  github: 'https://github.com/minhsangcoder',
  facebook: { url: 'https://www.facebook.com/minhsang2k5', label: 'minhsang2k5' },
  // Số Zalo được mã hoá base64 để không hiện ra trong HTML (chống bot quét số).
  // Đổi số: chạy  btoa('09xxxxxxxx')  trong console trình duyệt rồi dán kết quả vào đây.
  zalo: 'MDM1NjczNjQxMA==',
  email: 'minhsangcoder@gmail.com',
};

export type Job = {
  company: L;
  role: L;
  period: L;
  place: L;
  highlights: L[];
};

export const experience: Job[] = [
  {
    company: { vi: 'Công ty TNHH Dream Studio Team VN', en: 'Dream Studio Team VN Co., Ltd.' },
    role: { vi: 'Thực tập sinh Game Designer', en: 'Game Designer Intern' },
    period: { vi: '12/2026 – nay', en: 'Dec 2026 – present' },
    place: { vi: 'Cà Mau, Việt Nam', en: 'Ca Mau, Vietnam' },
    highlights: [],
  },
];

export type Project = {
  slug: string;
  index: string;
  name: string;
  kind: L;
  summary: L;
  stack: string[];
  status: L;
  source?: string;
  demo?: string;
  caseStudy?: string;
  stats: { value: string; label: L }[];
};

export const webProjects: Project[] = [
  {
    slug: 'sporthub',
    index: '01',
    name: 'SportHub',
    kind: { vi: 'Nền tảng đặt sân thể thao', en: 'Sports court booking platform' },
    summary: {
      vi: 'Người chơi tìm sân, giữ chỗ, thanh toán bằng QR, đặt theo nhóm và chia tiền, hoặc bán lại lượt đặt khi bận. Chủ sân cấu hình lịch và bảng giá theo khung giờ, nhân viên check-in tại quầy.',
      en: 'Players find a court, hold a slot, pay by QR, book as a group and split the bill, or resell a booking they can no longer use. Owners set opening hours and time-based pricing; staff check players in at the counter.',
    },
    stack: ['Java 21', 'Spring Boot', 'Spring Cloud Gateway', 'Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Docker'],
    status: { vi: 'Chạy local · 12 container', en: 'Runs locally · 12 containers' },
    source: 'https://github.com/minhsangcoder/sport-court-booking-system',
    caseStudy: '/work/sporthub',
    stats: [
      { value: '6 + 1', label: { vi: 'service + gateway', en: 'services + gateway' } },
      { value: '2.457', label: { vi: 'test pass, 0 fail', en: 'tests passing, 0 failing' } },
      { value: '−52%', label: { vi: 'p95 API tìm sân', en: 'p95 search API latency' } },
    ],
  },
  // Dự án đã deploy thì chỉ để link web (demo), không để link GitHub (source).
  {
    slug: 'mv-gym',
    index: '02',
    name: 'MV Gym',
    kind: { vi: 'Web luyện hát và học nhạc', en: 'Singing practice and music theory web app' },
    summary: {
      vi: 'Thả bản tự hát và bản karaoke vào, web so cao độ với tông của beat rồi chấm từng câu. Có thêm luyện thanh, đoán nốt và bài học nhạc lý. Âm thanh được xử lý ngay trong trình duyệt, không gửi lên server.',
      en: 'Drop in a recording of yourself and the karaoke track, and it checks your pitch against the key of the backing track, phrase by phrase. There are also vocal warm-ups, ear training and theory lessons. Audio is processed in the browser and never sent to a server.',
    },
    stack: ['React', 'TypeScript', 'Vite', 'Web Audio', 'ONNX Runtime Web', 'Firebase'],
    status: { vi: 'Đang chạy', en: 'Live' },
    demo: 'https://minhsangcoder.github.io/vocal-gym/',
    stats: [
      { value: '10', label: { vi: 'công cụ và mục học', en: 'tools and study sections' } },
      { value: '31', label: { vi: 'bài trong sổ tay nhạc lý', en: 'theory handbook lessons' } },
      { value: '4', label: { vi: 'lớp âm thanh AI tách được', en: 'stems split by AI' } },
    ],
  },
  {
    slug: 'tien-canh',
    index: '03',
    name: 'Tiến Cảnh',
    kind: { vi: 'Web showroom vật liệu xây dựng', en: 'Building materials showroom site' },
    summary: {
      vi: 'Khách mở web trên điện thoại để xem mẫu gạch, thiết bị vệ sinh, giá và tình trạng còn hàng, rồi gọi hoặc nhắn Zalo cho cửa hàng. Chủ cửa hàng tự chụp ảnh, sửa giá và bật tắt còn hàng ngay trên điện thoại. Web chỉ trưng bày, không bán online.',
      en: 'Customers browse tiles and bathroom fixtures on their phones, check prices and availability, then call or message the store on Zalo. The owners take photos, edit prices and toggle stock from their own phones. It is a showroom only, with no online checkout.',
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Cloudflare Workers'],
    status: { vi: 'Đang chạy', en: 'Live' },
    demo: 'https://vlxdtiencanh.cv/',
    stats: [
      { value: '5', label: { vi: 'nhóm hàng chính', en: 'main product groups' } },
      { value: '1200 px', label: { vi: 'ảnh tự nén trước khi tải lên', en: 'max photo size, compressed before upload' } },
      { value: 'RLS', label: { vi: 'khách chỉ đọc, admin mới được ghi', en: 'visitors read, only admins write' } },
    ],
  },
];

// TODO: thêm dự án game ở đây. Khi mảng còn rỗng, trang sẽ hiện một "ô trống" chờ dự án.
export const gameProjects: Project[] = [];

export const toolbox: { group: L; items: string[] }[] = [
  { group: { vi: 'Backend', en: 'Backend' }, items: ['Java 21', 'Spring Boot', 'Spring Cloud Gateway', 'Spring Security + JWT'] },
  { group: { vi: 'Frontend', en: 'Frontend' }, items: ['TypeScript', 'React', 'Next.js', 'Vite', 'Tailwind CSS'] },
  { group: { vi: 'Âm thanh trên trình duyệt', en: 'Audio in the browser' }, items: ['Web Audio', 'ONNX Runtime Web'] },
  { group: { vi: 'Dữ liệu & hạ tầng', en: 'Data & infra' }, items: ['PostgreSQL', 'Redis', 'RabbitMQ', 'MinIO', 'Docker Compose', 'Flyway', 'Supabase', 'Firebase', 'Cloudflare Workers'] },
  { group: { vi: 'Kiểm thử', en: 'Testing' }, items: ['JUnit 5', 'Testcontainers', 'OpenAPI contract test'] },
  // TODO: thêm nhóm Game, ví dụ { group: { vi: 'Game', en: 'Game' }, items: ['Unity', 'C#', 'Figma'] }
];
