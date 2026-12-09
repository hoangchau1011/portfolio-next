
export type Project = {
    slug: string;
    title: string;
    description: string;
    details: string;
    category: string;
    tags: string[];
    color: string;
    github?: string;
};

export const projects: Project[] = [

    {
        slug: "finance-planner",
        title: "Finance Planner",
        description:
            "Website quản lý tài chính cá nhân, theo dõi thu chi và hỗ trợ lập kế hoạch tài chính.",
        details:
            "Ứng dụng quản lý tài chính cá nhân được xây dựng bằng Next.js App Router và TypeScript, tích hợp cơ sở dữ liệu Neon thông qua Prisma ORM và hệ thống xác thực Better Auth.",
        category: "Web Development",
        tags: [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Prisma",
            "Neon",
            "Better Auth",
            "Zod",
            "Vitest",
        ],
        color: "blue",
        github: "https://github.com/hoangchau1011/finance-planner",
    },

    {
        slug: "plc-automation",
        title: "Hệ thống điều khiển tự động PLC Omron",

        description:
            "Thiết kế Grafcet và lập trình Ladder Logic cho hệ thống điều khiển tự động.",

        details:
            "Thực hành lập trình PLC Omron CP2E-N, phân tích đầu vào và đầu ra, thiết kế quy trình điều khiển tuần tự bằng CX-Programmer.",

        category: "Automation",

        tags: ["PLC", "Omron", "Ladder Logic", "Grafcet"],

        color: "orange",
    },
    {
        slug: "iot-turtle-incubator",
        title: "Hệ thống ấp trứng rùa IoT",

        description:
            "Giám sát và điều khiển môi trường ấp trứng sử dụng ESP32.",

        details:
            "Sử dụng cảm biến để giám sát nhiệt độ, trạng thái cửa và dữ liệu khí. Kết hợp hệ thống làm mát tự động và hiển thị dữ liệu trên ThingsBoard.",

        category: "IoT",

        tags: ["ESP32", "C++", "DS18B20", "ThingsBoard"],

        color: "green",
    },


    {
        slug: "nuclei-segmentation",
        title: "Phân vùng ảnh tế bào bằng U-Net",
        description:
            "Ứng dụng mạng nơ-ron tích chập U-Net để phân vùng nhân tế bào trong hình ảnh kính hiển vi.",
        details:
            "Nghiên cứu kiến trúc U-Net trong bài toán phân vùng ảnh tế bào, thực hiện tiền xử lý dữ liệu, huấn luyện mô hình và đánh giá kết quả dự đoán thông qua các chỉ số Dice Score và IoU.",
        category: "Artificial Intelligence",
        tags: [
            "Python",
            "PyTorch",
            "U-Net",
            "CNN",
            "Deep Learning",
            "Image Processing",
            "Computer Vision",
            "Google Colab",
        ],
        color: "purple",
        github: "https://github.com/hoangchau1011/cell-image-segmentation",
    },

    {
        slug: "traffic-light-ic",
        title: "Mạch đèn giao thông điều khiển bằng IC số",
        description:
            "Ứng dụng kỹ thuật điện tử số để thiết kế mạch điều khiển đèn giao thông hoạt động theo chu kỳ.",
        details:
            "Nghiên cứu nguyên lý hoạt động của các IC số và ứng dụng kiến thức logic số trong thiết kế mạch điều khiển ba trạng thái đèn đỏ, vàng và xanh theo trình tự xác định.",
        category: "Digital Electronics",
        tags: [
            "IC số",
            "Digital Logic",
            "Logic Gates",
            "Digital Electronics",
            "Circuit Design",
            "Electronics",
        ],
        color: "orange",
    },

];

export function getProject(slug: string) {
    return projects.find((project) => project.slug === slug);
}
