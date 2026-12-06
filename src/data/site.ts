// Toàn bộ nội dung có thể chỉnh sửa nằm ở đây.
// Mỗi chuỗi song ngữ có dạng { vi, en }.

export type L = { vi: string; en: string };

export const profile = {
  name: 'Nguyễn Minh Sang',
  alias: 'MSang',
  handle: 'msang',
  roles: { vi: 'Web Developer · Game Designer', en: 'Web Developer · Game Designer' } as L,
  school: { vi: 'Kỹ thuật phần mềm, Đại học Phenikaa (2023–2027)', en: 'Software Engineering, Phenikaa University (2023–2027)' } as L,
  location: { vi: 'Hà Nội, Việt Nam', en: 'Hanoi, Vietnam' } as L,
  // TODO: xác nhận vị trí bạn đang tìm
  lookingFor: { vi: 'Thực tập / Fresher Web Developer', en: 'Web Developer internship / fresher role' } as L,
  github: 'https://github.com/minhsangcoder',
  // TODO: điền email công khai. Để trống thì dòng email ở phần Liên hệ sẽ bị ẩn.
  email: '',
};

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
];

// TODO: thêm dự án game ở đây. Khi mảng còn rỗng, trang sẽ hiện một "ô trống" chờ dự án.
export const gameProjects: Project[] = [];

export const toolbox: { group: L; items: string[] }[] = [
  { group: { vi: 'Backend', en: 'Backend' }, items: ['Java 21', 'Spring Boot', 'Spring Cloud Gateway', 'Spring Security + JWT'] },
  { group: { vi: 'Frontend', en: 'Frontend' }, items: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'] },
  { group: { vi: 'Dữ liệu & hạ tầng', en: 'Data & infra' }, items: ['PostgreSQL', 'Redis', 'RabbitMQ', 'MinIO', 'Docker Compose', 'Flyway'] },
  { group: { vi: 'Kiểm thử', en: 'Testing' }, items: ['JUnit 5', 'Testcontainers', 'OpenAPI contract test'] },
  // TODO: thêm nhóm Game, ví dụ { group: { vi: 'Game', en: 'Game' }, items: ['Unity', 'C#', 'Figma'] }
];
