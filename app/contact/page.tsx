
import type { Metadata } from "next";
import Link from "next/link";
import {
    Code,
    Mail,
    FolderCode,
    ArrowUpRight,
    MessageCircle,
} from "lucide-react";

import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
    title: "Liên hệ",
    description: "Kết nối và trao đổi về các dự án cá nhân.",
};

export default function ContactPage() {
    return (
        <main className="portfolio-container candy-studio py-10">
            <section className="studio-intro">
                <div>
                    <span className="studio-eyebrow">
                        ♡ LET&apos;S CONNECT
                    </span>

                    <h1 className="portfolio-title mt-4 text-4xl font-bold sm:text-5xl">
                        Bắt đầu một cuộc trò chuyện.
                    </h1>

                    <p className="portfolio-description mt-4 max-w-xl leading-relaxed">
                        Kết nối, chia sẻ kiến thức và khám phá
                        những ý tưởng mới trong học tập,
                        nghiên cứu và công nghệ.
                    </p>
                </div>

                <div className="studio-floating-object" aria-hidden="true">
                    <MessageCircle size={72} strokeWidth={1.2} />
                </div>
            </section>

            <div className="studio-contact-grid">
                <a
                    href="https://github.com/hoangchau1011"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-candy="lavender"
                    className="studio-glass studio-contact-card"
                >
                    <div className="studio-icon">
                        <Code size={28} />
                    </div>

                    <h2 className="mt-4 text-xl font-semibold">
                        GitHub
                    </h2>

                    <p className="portfolio-description mt-2 text-sm">
                        Khám phá mã nguồn cá nhân
                    </p>

                    <span className="studio-contact-link">
                        Xem repository
                        <ArrowUpRight size={16} />
                    </span>
                </a>

                <a
                    href="#contact-form"
                    data-candy="pink"
                    className="studio-glass studio-contact-card"
                >
                    <div className="studio-icon">
                        <Mail size={28} />
                    </div>

                    <h2 className="mt-4 text-xl font-semibold">
                        Email
                    </h2>

                    <p className="portfolio-description mt-2 text-sm">
                        Trao đổi qua biểu mẫu
                    </p>

                    <span className="studio-contact-link">
                        Viết tin nhắn
                        <ArrowUpRight size={16} />
                    </span>
                </a>

                <Link
                    href="/projects"
                    data-candy="peach"
                    className="studio-glass studio-contact-card"
                >
                    <div className="studio-icon">
                        <FolderCode size={28} />
                    </div>

                    <h2 className="mt-4 text-xl font-semibold">
                        Projects
                    </h2>

                    <p className="portfolio-description mt-2 text-sm">
                        Những dự án mình thực hiện
                    </p>

                    <span className="studio-contact-link">
                        Khám phá dự án
                        <ArrowUpRight size={16} />
                    </span>
                </Link>
            </div>

            <ContactForm />
        </main>
    );
}
