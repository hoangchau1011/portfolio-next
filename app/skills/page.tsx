
import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import SkillsPanel from "@/components/skills-panel";

export const metadata: Metadata = {
    title: "Kỹ năng & Công nghệ",
    description: "Những kỹ năng và công nghệ mình sử dụng.",
};

export default function SkillsPage() {
    return (
        <main className="portfolio-container candy-studio py-10">
            <section className="studio-intro">
                <div>
                    <span className="studio-eyebrow">
                        ✦ MY TOOLBOX
                    </span>

                    <h1 className="portfolio-title mt-4 text-4xl font-bold sm:text-5xl">
                        Kỹ năng & Công nghệ
                    </h1>

                    <p className="portfolio-description mt-4 max-w-xl leading-relaxed">
                        Những công cụ và kiến thức giúp mình biến
                        ý tưởng thành các dự án thực tế, từ lập trình
                        website đến tự động hóa và trí tuệ nhân tạo.
                    </p>
                </div>

                <div className="studio-floating-object" aria-hidden="true">
                    <Sparkles size={72} strokeWidth={1.2} />
                </div>
            </section>

            <SkillsPanel />
        </main>
    );
}
