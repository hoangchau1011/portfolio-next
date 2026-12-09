
export type ProjectImage = {
    src?: string;
    alt: string;
    icon?: "monitor" | "code" | "model" | "chart" | "dashboard" | "image";
    tone?: "lavender" | "pink" | "peach" | "mint" | "lilac";
};

export type ProjectDetail = {
    objective: string;
    process: string[];
    results: string[];
    lessons: string[];
    images: ProjectImage[];
    demo?: string;
};

export const projectDetails: Record<string, ProjectDetail> = {
    "finance-planner": {
        objective:
            "Xây dựng ứng dụng quản lý tài chính cá nhân giúp người dùng theo dõi các khoản thu chi, quản lý giao dịch và lập kế hoạch tài chính.",

        process: [
            "Phân tích yêu cầu và thiết kế cấu trúc ứng dụng.",
            "Xây dựng giao diện với Next.js và TypeScript.",
            "Thiết kế cơ sở dữ liệu bằng Prisma và Neon.",
            "Phát triển chức năng quản lý giao dịch.",
            "Tích hợp hệ thống xác thực Better Auth.",
            "Kiểm thử chức năng và chuẩn bị triển khai ứng dụng.",
        ],

        results: [
            "Xây dựng ứng dụng Finance Planner phiên bản v1.0.",
            "Phát triển chức năng thêm, sửa và xóa giao dịch.",
            "Tích hợp bộ lọc và quản lý dữ liệu thu chi.",
            "Kết nối cơ sở dữ liệu PostgreSQL trên Neon.",
            "Tích hợp đăng nhập bằng GitHub.",
        ],

        lessons: [
            "Phát triển ứng dụng Full-stack với Next.js.",
            "Thiết kế và quản lý cơ sở dữ liệu.",
            "Xác thực người dùng và bảo vệ đường dẫn.",
            "Kiểm tra dữ liệu đầu vào bằng Zod.",
            "Quản lý phiên bản và kiểm thử phần mềm.",
        ],

        images: [
            {
                src: "/projects/finance-planner/1.png",
                alt: "Giao diện Finance Planner",
                icon: "dashboard",
                tone: "lavender",
            },
            {
                src: "/projects/finance-planner/2.png",
                alt: "Các chức năng quản lý tài chính",
                icon: "monitor",
                tone: "pink",
            },
            {
                src: "/projects/finance-planner/3.png",
                alt: "Giao diện ứng dụng Finance Planner",
                icon: "chart",
                tone: "mint",
            },
        ],
    },

    "plc-automation": {
        objective:
            "Thiết kế mô hình điều khiển tự động cho hệ thống chiết rót và đóng nắp chai sử dụng PLC Omron.",

        process: [
            "Phân tích yêu cầu của mô hình.",
            "Xác định chức năng và các tín hiệu vào ra.",
            "Thiết kế sơ đồ Grafcet.",
            "Xây dựng chương trình Ladder Logic.",
            "Thiết kế giao diện điều khiển HMI.",
            "Mô phỏng, kiểm thử và đánh giá hệ thống.",
        ],

        results: [
            "Xây dựng phương án điều khiển tuần tự.",
            "Phát triển chương trình điều khiển trên CX-Programmer.",
            "Tiếp tục kiểm thử và hoàn thiện mô hình.",
        ],

        lessons: [
            "Phân tích hệ thống điều khiển tự động.",
            "Thiết kế Grafcet và Ladder Logic.",
            "Tổ chức các trạng thái hoạt động.",
            "Tìm hiểu giao tiếp giữa PLC và HMI.",
            "Đánh giá chương trình thông qua mô phỏng.",
        ],

        images: [
            {
                alt: "Hình ảnh mô hình dự án PLC Omron",
                icon: "model",
                tone: "peach",
            },
            {
                src: "/projects/plc/PLC.png",
                alt: "Hình ảnh bổ sung chương trình Ladder Logic",
                icon: "code",
                tone: "lavender",
            },
            {
                alt: "Giao diện điều khiển HMI",
                icon: "dashboard",
                tone: "mint",
            },
        ],
    },

    "iot-turtle-incubator": {
        objective:
            "Ứng dụng ESP32 và cảm biến để giám sát các thông số môi trường trong mô hình ấp trứng rùa.",

        process: [
            "Phân tích các thông số môi trường cần giám sát.",
            "Lựa chọn cảm biến và bộ điều khiển ESP32.",
            "Xây dựng chương trình thu thập dữ liệu.",
            "Phát triển chức năng giám sát và cảnh báo.",
            "Tích hợp phần cứng và phần mềm.",
            "Kiểm tra hoạt động của hệ thống.",
        ],

        results: [
            "Phát triển chức năng thu thập dữ liệu cảm biến.",
            "Xây dựng phương án giám sát môi trường.",
            "Tích hợp chức năng cảnh báo và điều khiển.",
            "Ứng dụng ESP32 trong hệ thống IoT.",
        ],

        lessons: [
            "Lập trình vi điều khiển ESP32.",
            "Thu thập và xử lý dữ liệu cảm biến.",
            "Thiết kế hệ thống IoT.",
            "Tích hợp phần cứng và phần mềm.",
            "Kiểm tra hoạt động của các thành phần trong hệ thống.",
        ],

        images: [
            {
                src: "/projects/iot/1.png",
                alt: "Hình ảnh hệ thống IoT",
                icon: "model",
                tone: "mint",
            },
            {
                src: "/projects/iot/2.png",
                alt: "Hình ảnh dự án giám sát môi trường",
                icon: "dashboard",
                tone: "lavender",
            },
            {
                src: "/projects/iot/3.png",
                alt: "Hình ảnh bổ sung hệ thống IoT",
                icon: "image",
                tone: "peach",
            },
        ],
    },

    "nuclei-segmentation": {
        objective:
            "Ứng dụng kiến trúc U-Net để tự động phân vùng nhân tế bào trong ảnh kính hiển vi và đánh giá khả năng dự đoán của mô hình.",

        process: [
            "Tìm hiểu kiến trúc CNN và U-Net.",
            "Chuẩn bị bộ dữ liệu ảnh tế bào và Ground Truth.",
            "Tiền xử lý và chuẩn hóa dữ liệu hình ảnh.",
            "Xây dựng mô hình U-Net bằng PyTorch.",
            "Huấn luyện mô hình trên Google Colab.",
            "Đánh giá kết quả bằng Dice Score và IoU.",
            "So sánh ảnh dự đoán với Ground Truth.",
        ],

        results: [
            "Xây dựng mô hình U-Net cho bài toán phân vùng nhân tế bào.",
            "Thực hiện dự đoán mặt nạ phân vùng.",
            "So sánh kết quả dự đoán với Ground Truth.",
            "Đánh giá chất lượng phân vùng bằng Dice Score và IoU.",
        ],

        lessons: [
            "Tiền xử lý dữ liệu hình ảnh.",
            "Hiểu nguyên lý Encoder và Decoder của U-Net.",
            "Xây dựng và huấn luyện mô hình Deep Learning.",
            "Sử dụng PyTorch và Google Colab.",
            "Phân tích các chỉ số đánh giá phân vùng.",
        ],

        images: [
            {
                src: "/projects/nuclei/prediction_006.png",
                alt: "Kết quả dự đoán phân vùng ảnh tế bào",
                icon: "image",
                tone: "lilac",
            },
            {
                alt: "Quá trình huấn luyện mô hình U-Net",
                icon: "code",
                tone: "pink",
            },
            {
                src: "/projects/nuclei/3.png",
                alt: "Hình ảnh thực nghiệm phân vùng tế bào",
                icon: "chart",
                tone: "mint",
            },
        ],
    },

    "traffic-light-ic": {
        objective:
            "Ứng dụng kiến thức kỹ thuật điện tử số để thiết kế mạch điều khiển đèn giao thông sử dụng IC số, với các trạng thái đèn hoạt động theo chu kỳ.",

        process: [
            "Phân tích yêu cầu hoạt động của hệ thống đèn giao thông.",
            "Xác định trình tự các trạng thái đèn đỏ, vàng và xanh.",
            "Tìm hiểu chức năng của các IC số sử dụng trong mạch.",
            "Thiết kế sơ đồ nguyên lý.",
            "Kiểm tra các trạng thái logic.",
            "Đánh giá hoạt động của mạch.",
        ],

        results: [
            "Phương án thiết kế mạch điều khiển bằng IC số.",
            "Xác định trình tự hoạt động của các trạng thái đèn.",
            "Hình ảnh dự án được trình bày trong Gallery.",
            "Thông số và kết quả thực nghiệm chi tiết sẽ được cập nhật sớm.",
        ],

        lessons: [
            "Ứng dụng kiến thức logic số.",
            "Phân tích nguyên lý hoạt động của IC.",
            "Thiết kế sơ đồ mạch điện tử số.",
            "Phân tích các trạng thái và tín hiệu logic.",
        ],

        images: [
            {
                src: "/projects/traffic-light/1.png",
                alt: "Hình ảnh mạch đèn giao thông",
                icon: "code",
                tone: "lavender",
            },
            {
                src: "/projects/traffic-light/2.png",
                alt: "Hình ảnh thiết kế mạch điều khiển",
                icon: "monitor",
                tone: "pink",
            },
            {
                src: "/projects/traffic-light/3.png",
                alt: "Hình ảnh bổ sung dự án điện tử số",
                icon: "model",
                tone: "peach",
            },
        ],
    },
};
