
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
        slug: "portfolio",
        title: "Portfolio cá nhân",
        description:
            "Website giới thiệu bản thân, kỹ năng và các dự án cá nhân.",

        details:
            "Xây dựng website cá nhân bằng Next.js với các trang giới thiệu, danh sách dự án, bộ lọc theo tag và chế độ sáng/tối.",

        category: "Web Development",

        tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],

        color: "blue",

        github: "https://github.com/hoangchau1011/portfolio-next",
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
        slug: "brats-segmentation",
        title: "Phân vùng ảnh y tế khối u não",

        description:
            "Ứng dụng mô hình U-Net để phân vùng khối u trên ảnh MRI.",

        details:
            "Nghiên cứu xử lý ảnh y tế trên bộ dữ liệu BraTS-GLI, thực hiện tiền xử lý, huấn luyện mô hình và đánh giá bằng Dice Score và IoU.",

        category: "Artificial Intelligence",

        tags: ["Python", "PyTorch", "U-Net", "BraTS-GLI"],

        color: "purple",
    },
];

export function getProject(slug: string) {
    return projects.find((project) => project.slug === slug);
}
