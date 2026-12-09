const projectList = [
  {
    name: "MeGo",
    mark: "M",
    meta: "Đồ án tốt nghiệp · 05/2026 – 08/2026 · Deputy Leader & Full-stack Developer · nhóm 5 người",
    tags: [
      "Node.js",
      "Express",
      "MongoDB",
      "React",
      "Vite",
      "Socket.IO",
      "VNPay",
    ],
    description:
      "Nền tảng thuê xe đa vai trò, hỗ trợ tìm kiếm phương tiện, đặt lịch, hợp đồng điện tử, xác minh danh tính và bảng điều khiển quản trị.",
    details: [
      "Phát triển giao diện khám phá xe và quy trình đặt chỗ bằng React.",
      "Xây dựng REST API, phân quyền JWT và vòng đời hợp đồng điện tử.",
      "Tích hợp OCR giấy tờ, xác thực khuôn mặt, gửi OTP và lưu trữ tài liệu an toàn.",
    ],
    url: "https://megofe.vercel.app",
    sources: [
      ["Frontend", "https://gitlab.com/tainguyen4567/megofe"],
      ["Backend", "https://gitlab.com/tainguyen4567/megobe"],
    ],
  },
  {
    name: "SmartFinance AI",
    mark: "S",
    meta: "Dự án cá nhân",
    tags: ["React", "Vite", "Node.js", "Express", "MongoDB", "Gemini AI"],
    description:
      "Không gian quản lý tài chính cá nhân với theo dõi giao dịch, phân tích dòng tiền, ngân sách và tư vấn AI.",
    details: [
      "Thiết kế dashboard trực quan cho giao dịch và ngân sách.",
      "Xây dựng API Node.js, Express và MongoDB.",
      "Tích hợp Google OAuth và Gemini AI.",
    ],
    url: "https://smart-finance-ai-nu.vercel.app/",
    sources: [["Mã nguồn", "https://github.com/tainguyen4567/SmartFinanceAI"]],
  },
  {
    name: "MovieTheater",
    mark: "M",
    meta: "Full-stack · Rạp chiếu phim trực tuyến",
    tags: ["Java", "Spring Boot", "PostgreSQL", "React", "TypeScript", "VNPay"],
    description:
      "Ứng dụng khám phá phim, xem lịch chiếu, chọn ghế và đặt vé trực tuyến.",
    details: [
      "Phát triển giao diện React và TypeScript.",
      "Xây dựng REST API với Spring Boot, Spring Security và JWT.",
      "Kết nối PostgreSQL trên Neon cùng quy trình thanh toán VNPay.",
    ],
    url: "https://movie-theater-frontend-sigma.vercel.app/",
    sources: [
      ["Frontend", "https://gitlab.com/tainguyen4567/movie-theater-frontend"],
      ["Backend", "https://gitlab.com/tainguyen4567/movie-theater-backend"],
    ],
  },
  {
    name: "Co-Fitness",
    mark: "C",
    meta: "Full-stack · Nền tảng kết nối huấn luyện viên",
    tags: ["Node.js", "Express", "MongoDB", "React", "JWT", "Vercel"],
    description:
      "Nền tảng tìm huấn luyện viên, đặt lịch tập, ghi nhật ký luyện tập và theo dõi tiến độ.",
    details: [
      "Tạo hồ sơ PT, bộ lọc chuyên môn và lịch đặt buổi tập.",
      "Phát triển giao diện theo dõi bài tập ưu tiên thiết bị di động.",
      "Xử lý xung đột lịch hẹn và lưu lịch sử đánh giá.",
    ],
    url: "https://co-fitness-fe-sztj.vercel.app/",
    sources: [
      ["Frontend", "https://gitlab.com/tainguyen4567/co-fitness_fe"],
      ["Backend", "https://gitlab.com/tainguyen4567/co-fitness_be"],
    ],
  },
  {
    name: "MeBike",
    mark: "B",
    meta: "Full-stack · Sàn thương mại xe máy",
    tags: ["Node.js", "Express", "MongoDB", "React", "Socket.IO", "VNPay"],
    description:
      "Ứng dụng thương mại điện tử để duyệt, mua và bán xe máy với bộ lọc giá, thông số và quy trình thanh toán.",
    details: [
      "Xây dựng danh mục xe, thư viện ảnh và bộ lọc tìm kiếm.",
      "Phát triển API quản lý sản phẩm, đơn hàng và yêu cầu tư vấn.",
      "Tích hợp xác thực và tối ưu trải nghiệm trên di động.",
    ],
    url: "https://mebikefe.vercel.app/",
    sources: [
      ["Frontend", "https://gitlab.com/tainguyen4567/mebikefe"],
      ["Backend", "https://gitlab.com/tainguyen4567/mebike"],
    ],
  },
];

export const projectTags = [
  ...new Set(projectList.flatMap((project) => project.tags)),
];
export default projectList;
