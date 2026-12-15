import { STAGE_HEIGHT, STAGE_WIDTH } from "../hooks/useScreenSize";

// Stage = "kanvas" desain desktop yang di-scale biar pas di layar apapun.
// Semua angka px (left: 830px, top: 840px, dst) tetap bener,
// cuma ukurannya ikut mengecil/membesar barengan.
//
// Kanvasnya minimal 1920x1080 (ukuran desain), tapi kalau layarnya lebih
// tinggi/lebar (misal MacBook 16:10), kanvasnya ikut dipanjangin
// biar tetap nutup SELURUH layar. Jadi hiasan kayak batu & astronot
// tetap nempel & kepotong di pinggir layar, persis kayak desain aslinya.
//
// Catatan: elemen "fixed" di dalam sini posisinya ikut ke Stage (bukan ke layar),
// karena parent-nya punya transform. Karena Stage = seluas layar, hasilnya sama aja.
export default function Stage({ scale, width, height, children }) {
    return (
        <div
            className="absolute left-0 top-0 origin-top-left"
            style={{
                width: Math.max(width / scale, STAGE_WIDTH),
                height: Math.max(height / scale, STAGE_HEIGHT),
                transform: `scale(${scale})`,
            }}
        >
            {children}
        </div>
    );
}
