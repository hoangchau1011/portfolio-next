
"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

const contactEmail =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "";

export default function ContactForm() {
    const [status, setStatus] = useState("");

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        const data = new FormData(event.currentTarget);

        const name = String(data.get("name") || "").trim();
        const email = String(data.get("email") || "").trim();
        const message = String(data.get("message") || "").trim();

        if (!name || !email || !message) {
            setStatus("Vui lòng nhập đầy đủ thông tin.");
            return;
        }

        const content =
            `Họ và tên: ${name}\nEmail: ${email}\n\n${message}`;

        if (contactEmail) {
            const subject = encodeURIComponent(
                "Liên hệ qua Portfolio"
            );

            window.location.href =
                `mailto:${contactEmail}?subject=${subject}&body=${encodeURIComponent(content)}`;

            setStatus("Bạn cần gửi thư trong ứng dụng email.");
            return;
        }

        try {
            await navigator.clipboard.writeText(content);
            setStatus("Đã sao chép nội dung tin nhắn.");
        } catch {
            setStatus("Không thể sao chép. Vui lòng thử lại.");
        }
    }

    return (
        <section
            id="contact-form"
            className="studio-glass studio-message"
        >
            <span className="studio-eyebrow">
                ♡ A LITTLE MESSAGE
            </span>

            <h2 className="portfolio-title mt-3 text-2xl font-bold">
                Viết vài lời cho mình
            </h2>

            <p className="portfolio-description mt-3">
                Mỗi ý tưởng đều có thể bắt đầu từ một lời chào.
            </p>

            <form
                onSubmit={handleSubmit}
                className="mt-7 space-y-5"
            >
                <div className="grid gap-5 sm:grid-cols-2">
                    <label className="studio-field">
                        <span>Họ và tên</span>

                        <input
                            name="name"
                            placeholder="Tên của bạn"
                            autoComplete="name"
                            maxLength={100}
                            required
                        />
                    </label>

                    <label className="studio-field">
                        <span>Email</span>

                        <input
                            name="email"
                            type="email"
                            placeholder="example@email.com"
                            autoComplete="email"
                            maxLength={254}
                            required
                        />
                    </label>
                </div>

                <label className="studio-field">
                    <span>Nội dung tin nhắn</span>

                    <textarea
                        name="message"
                        rows={6}
                        maxLength={2000}
                        placeholder="Bạn muốn chia sẻ điều gì?"
                        required
                    />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="portfolio-description text-xs">
                        Không nhập thông tin nhạy cảm.
                    </p>

                    <button
                        type="submit"
                        className="portfolio-button"
                    >
                        <Send size={18} />

                        {contactEmail
                            ? "Soạn email"
                            : "Sao chép tin nhắn"}
                    </button>
                </div>

                <p
                    role="status"
                    className="portfolio-description text-sm"
                >
                    {status}
                </p>
            </form>
        </section>
    );
}
