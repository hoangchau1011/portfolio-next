
"use client";

import { useState, useRef } from "react";
import type { FormEvent } from "react";

import {
    Mail,
    Send,
    LoaderCircle,
    CheckCircle2,
    AlertCircle,
    RotateCcw,
} from "lucide-react";

type Status =
    | "idle"
    | "sending"
    | "success"
    | "error";

export default function ContactForm() {
    const [status, setStatus] =
        useState<Status>("idle");

    const [error, setError] = useState("");

    const submitting = useRef(false);

    const formId =
        process.env.NEXT_PUBLIC_FORMSPREE_ID;

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (submitting.current) return;

        if (!formId) {
            setError(
                "Chức năng gửi email chưa được cấu hình."
            );

            setStatus("error");
            return;
        }

        const form = event.currentTarget;
        const formData = new FormData(form);

        submitting.current = true;
        setStatus("sending");
        setError("");

        try {
            const response = await fetch(
                `https://formspree.io/f/${formId}`,
                {
                    method: "POST",
                    body: formData,
                    headers: {
                        Accept: "application/json",
                    },
                }
            );

            if (!response.ok) {
                throw new Error(
                    response.status === 429
                        ? "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau."
                        : "Không thể gửi tin nhắn. Vui lòng thử lại."
                );
            }

            setStatus("success");
            form.reset();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Đã xảy ra lỗi khi gửi tin nhắn."
            );

            setStatus("error");
        } finally {
            submitting.current = false;
        }
    }

    return (
        <section
            data-candy="lavender"
            className="studio-glass contact-mail-card"
        >
            <div className="contact-mail-header">
                <div className="studio-icon">
                    <Mail size={27} />
                </div>

                <div>
                    <span className="studio-eyebrow">
                        ✦ SEND A MESSAGE
                    </span>

                    <h2>Gửi tin nhắn</h2>

                    <p className="portfolio-description">
                        Hãy để lại lời nhắn cho mình nhé!
                    </p>
                </div>
            </div>

            {status === "success" ? (
                <div
                    className="contact-mail-success"
                    role="status"
                >
                    <div className="contact-success-icon">
                        <CheckCircle2 size={36} />
                    </div>

                    <h3>Gửi tin nhắn thành công!</h3>

                    <p className="portfolio-description">
                        Cảm ơn bạn đã liên hệ.
                        Mình sẽ phản hồi khi có thể.
                    </p>

                    <button
                        type="button"
                        className="portfolio-button"
                        onClick={() => setStatus("idle")}
                    >
                        <RotateCcw size={17} />
                        Gửi tin nhắn khác
                    </button>
                </div>
            ) : (
                <form
                    className="contact-mail-form"
                    onSubmit={handleSubmit}
                    aria-busy={status === "sending"}
                >
                    <fieldset disabled={status === "sending"}>
                        <div className="contact-mail-grid">
                            <div className="contact-mail-field">
                                <label htmlFor="contact-name">
                                    Họ và tên
                                </label>

                                <input
                                    id="contact-name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="Nhập họ và tên"
                                    maxLength={100}
                                    required
                                />
                            </div>

                            <div className="contact-mail-field">
                                <label htmlFor="contact-email">
                                    Email của bạn
                                </label>

                                <input
                                    id="contact-email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="example@email.com"
                                    maxLength={254}
                                    required
                                />
                            </div>
                        </div>

                        <div className="contact-mail-field">
                            <label htmlFor="contact-subject">
                                Chủ đề
                            </label>

                            <input
                                id="contact-subject"
                                name="subject"
                                type="text"
                                placeholder="Bạn muốn trao đổi về vấn đề gì?"
                                maxLength={150}
                                required
                            />
                        </div>

                        <div className="contact-mail-field">
                            <label htmlFor="contact-message">
                                Nội dung tin nhắn
                            </label>

                            <textarea
                                id="contact-message"
                                name="message"
                                rows={6}
                                placeholder="Nhập nội dung tin nhắn..."
                                minLength={10}
                                maxLength={3000}
                                required
                            />
                        </div>

                        <input
                            type="text"
                            name="_gotcha"
                            tabIndex={-1}
                            autoComplete="off"
                            className="contact-honeypot"
                        />

                        {status === "error" && (
                            <div
                                role="alert"
                                className="contact-mail-error"
                            >
                                <AlertCircle size={19} />
                                <span>{error}</span>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="contact-mail-submit"
                            disabled={status === "sending"}
                        >
                            {status === "sending" ? (
                                <>
                                    <LoaderCircle
                                        size={19}
                                        className="contact-mail-spinner"
                                    />
                                    Đang gửi tin nhắn...
                                </>
                            ) : (
                                <>
                                    <Send size={18} />
                                    Gửi tin nhắn
                                </>
                            )}
                        </button>
                    </fieldset>

                    <p className="contact-mail-note">
                        Thông tin bạn cung cấp được gửi qua
                        Formspree để tiếp nhận và phản hồi liên hệ.
                        Vui lòng không gửi thông tin nhạy cảm.
                    </p>
                </form>
            )}
        </section>
    );
}
