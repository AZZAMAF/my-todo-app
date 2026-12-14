import { STAGE_HEIGHT, STAGE_WIDTH } from "../hooks/useScreenSize";

// Stage = kanvas 1920x1080 yang di-scale biar pas di layar apapun.
// Jadi semua angka px (left: 830px, top: 840px, dst) tetap bener,
// cuma ukurannya ikut mengecil/membesar barengan.
// Catatan: elemen "fixed" di dalam sini posisinya ikut ke Stage (bukan ke layar),
// karena parent-nya punya transform.
export default function Stage({ scale, children }) {
    return (
        <div
            className="absolute left-1/2 top-1/2"
            style={{
                width: STAGE_WIDTH,
                height: STAGE_HEIGHT,
                transform: `translate(-50%, -50%) scale(${scale})`,
            }}
        >
            {children}
        </div>
    );
}
