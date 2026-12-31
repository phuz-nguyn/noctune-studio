<div align="center">

<img src="./icon-192.png" width="84" height="84" alt="Noctune Studio" style="border-radius:20px;" />

# `N O C T U N E`  ·  **S T U D I O**

*Một phòng thu âm nhạc chạy gọn trong trình duyệt — nơi đêm muộn, ánh kính lỏng và bản nhạc của bạn gặp nhau.*

<p>
  <a href="https://phuz-nguyn.github.io/noctune-studio/">
    <img src="https://img.shields.io/badge/LIVE_DEMO-NOCTUNE_STUDIO-E8C57B?style=for-the-badge&labelColor=0D0F17" alt="Live Demo" />
  </a>
  <a href="https://phuz-nguyn.github.io/noctune-lite/">
    <img src="https://img.shields.io/badge/LIGHTWEIGHT-NOCTUNE_LITE-7DD3FC?style=for-the-badge&labelColor=0D0F17" alt="Noctune Lite" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/VERSION-v64-C9A86A?style=flat-square&labelColor=11131C" alt="Version" />
  <img src="https://img.shields.io/badge/PWA-OFFLINE_READY-34D399?style=flat-square&labelColor=11131C" alt="PWA" />
  <img src="https://img.shields.io/badge/AUDIO-WEB_AUDIO_API-F5D08A?style=flat-square&labelColor=11131C" alt="Web Audio" />
  <img src="https://img.shields.io/badge/THEME-OBSIDIAN_×_LIQUID_GLASS-A78BFA?style=flat-square&labelColor=11131C" alt="Theme" />
</p>

</div>

---

> **“Không cài app nặng. Không gửi nhạc lên server. Chỉ kéo file vào và biến chiếc tai nghe thường thành phòng thu lúc 2 giờ sáng.”**

---

## ✦ Có gì bên trong?

| Khu vực | Điểm nổi bật |
| :--- | :--- |
| **🎛 Âm thanh & Không gian** | Gợi ý nhanh 1 chạm, kết cấu âm thanh (*Slowed, Mưa đêm, Nightcore, Đĩa than Vinyl, Cassette cũ, 8D...*), không gian phòng thu, chỉnh Bass / Treble / Reverb / Tốc độ / Độ rộng sân khấu & Brickwall Limiter chống vỡ tiếng. |
| **🎚 EQ 10 dải & Mastering** | Cân chỉnh chi tiết 10 band, lọc đục vocal (`vocalMud` / `vocalPresence`), A/B bật-tắt FX ngay tức thì và xuất file WAV. |
| **📝 Lời `.lrc` & Ngắm cảnh** | Tự khớp lời theo bài, gắn `.lrc` thủ công có ô tìm kiếm không dấu, chế độ **Ngắm cảnh (Zen Mode)** full màn hình với đồng hồ và banner lời mượt. |
| **💿 Art Stage & Cover Style** | Đĩa than tròn quay thật, bóng xếp lớp Hi-Fi, vòng tiến độ `2.5px` bám sát mép bìa, viền sáng *Spatial Glass* khi bật chế độ kính lỏng, hỗ trợ xoay **Ngang / Dọc** trên iPad. |
| **🫧 Obsidian × Liquid Glass** | Đổi qua lại giữa **Atelier Obsidian** sang tối và **Liquid Glass** trong suốt, mỗi hệ máy có hiệu ứng chuyển riêng (PC lăng kính chéo · Tablet gợn tròn · Mobile sương dọc). |
| **📱 Tối ưu đa nền tảng** | Tự thích nghi từ **Mobile** (`≤ 599px`), **Tablet / iPad Pro 13** (`600–1180px`) đến **PC** (`≥ 1181px`). Có **Document PiP** nổi riêng trên desktop. |
| **💾 Local-first & Riêng tư** | Toàn bộ thư viện nhạc, ảnh bìa và lời `.lrc` lưu thẳng trong **IndexedDB** của trình duyệt. Kèm sẵn bài demo **Hong Kong (feat. 王菲季候風) — The Weeknd** khi mới mở lần đầu. |

---

## ✦ Mở nhanh & trải nghiệm

1. Truy cập **[phuz-nguyn.github.io/noctune-studio](https://phuz-nguyn.github.io/noctune-studio/)**.
2. Nghe thử ngay bài **demo mặc định** (có sẵn ảnh bìa và lời `.lrc` đồng bộ).
3. Nhấn **`+ Chọn Nhạc`** hoặc kéo thả cả thư mục **MP3 / WAV / FLAC / M4A / OGG + `.lrc`** vào cửa sổ để xây thư viện riêng.
4. *(Tùy chọn)* Nhấn **Add to Home Screen / Cài đặt ứng dụng** để dùng như app PWA.

---

## ✦ Cấu trúc repo

```text
noctune-studio/
├── index.html          # Toàn bộ giao diện & Web Audio engine (single-file)
├── sw.js               # Service Worker cache PWA (bỏ qua Range/MP3 stream)
├── manifest.json       # Cấu hình PWA & icon ứng dụng
├── icon-192.png        # Icon 192×192
├── icon-512.png        # Icon 512×512
└── demo/
    ├── demo.mp3        # Nhạc demo mặc định (tách riêng để index.html nhẹ)
    ├── demo.lrc        # Lời đồng bộ cho bài demo
    └── demo-cover.jpg  # Ảnh bìa tách từ ID3
