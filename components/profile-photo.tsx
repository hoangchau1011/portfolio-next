
import Image from "next/image";

export default function ProfilePhoto() {
    return (
        <div className="candy-avatar">
            <div className="candy-avatar-glow" />

            <div className="candy-avatar-ring">
                <Image
                    src="/profile.jpg"
                    alt="Ảnh đại diện"
                    width={240}
                    height={240}
                    priority
                    className="candy-avatar-image"
                />
            </div>

            <span
                className="candy-avatar-star star-one"
                aria-hidden="true"
            >
                ✦
            </span>

            <span
                className="candy-avatar-star star-two"
                aria-hidden="true"
            >
                ✧
            </span>

            <span
                className="candy-avatar-star star-three"
                aria-hidden="true"
            >
                ✦
            </span>
        </div>
    );
}
