<div align="center">
  <img src="./icon-192.png" alt="Noctune Studio" width="92" height="92" />
  <h1><code>N</code> <code>O</code> <code>C</code> <code>T</code> <code>U</code> <code>N</code> <code>E</code> · <strong>S T U D I O</strong></h1>
  <p><em>Một phòng thu âm nhạc chạy gọn trong trình duyệt — nơi đêm muộn, ánh kính lỏng và bản nhạc của bạn gặp nhau.</em></p>
  <p>
    <a href="https://phuz-nguyn.github.io/noctune-studio/"><img src="https://img.shields.io/badge/LIVE_DEMO-NOCTUNE_STUDIO-e6c47a?style=for-the-badge&labelColor=0d111a&color=e6c47a" alt="Live Demo — Noctune Studio" /></a>
    &nbsp;
    <a href="https://phuz-nguyn.github.io/noctune-lite/"><img src="https://img.shields.io/badge/LIGHTWEIGHT-NOCTUNE_LITE-7dd3fc?style=for-the-badge&labelColor=0d111a&color=7dd3fc" alt="Lightweight — Noctune Lite" /></a>
  </p>
  <p>
    <a href="./noctune_studio_changelog_handoff.md"><img src="https://img.shields.io/badge/VERSION-v154-e6c47a?style=flat-square&labelColor=0d111a" alt="Version v154" /></a>
    <img src="https://img.shields.io/badge/PWA-OFFLINE_READY-34d399?style=flat-square&labelColor=0d111a" alt="PWA Offline Ready" />
    <img src="https://img.shields.io/badge/AUDIO-WEB_AUDIO_API-fbbf24?style=flat-square&labelColor=0d111a" alt="Web Audio API" />
    <img src="https://img.shields.io/badge/THEME-OBSIDIAN_%C3%97_LIQUID_GLASS-a78bfa?style=flat-square&labelColor=0d111a" alt="Obsidian x Liquid Glass" />
    <img src="https://img.shields.io/badge/ENGINE-6--MODULE_SYNC-38bdf8?style=flat-square&labelColor=0d111a" alt="6-Module Sync" />
  </p>
</div>

---

> *“Không cài app nặng. Không gửi nhạc lên server. Chỉ kéo file vào và biến chiếc tai nghe thường thành phòng thu lúc 2 giờ sáng.”*

## ✦ Có gì bên trong?

| Khu vực | Điểm nổi bật |
| :--- | :--- |
| **◈ Âm thanh & Không gian** | Gợi ý nhanh 1 chạm, **Kết cấu** (*Slowed, Mưa đêm, Nightcore, Đĩa than Vinyl, Cassette cũ, 8D...*), **Không gian** phòng thu, **Bộ trộn không khí đa lớp**, chỉnh Bass / Treble / Reverb / Tốc độ / Độ rộng sân khấu & **Brickwall Limiter** chống vỡ tiếng. |
| **≡ EQ 10 dải & Mastering** | Cân chỉnh chi tiết 10 band, lọc đục vocal (`vocalMud` / `vocalPresence`), A/B bật-tắt FX ngay tức thì và xuất file **WAV**. |
| **◉ Cá nhân hóa 6 mô-đun** | Đồng bộ xuyên suốt `window.__ctxCore` (*heartbeat nền 1s từ V154*), **Flow V3.5**, **Smart Auto-Ambience**, **Gu EQ & Sở thích**, **Hộ chiếu & Nghi thức**, và **Wrapped hai chiều**. |
| **♪ Lời `.lrc` & Ngắm cảnh** | Tự khớp lời có mốc giây (file lỗi toàn `[00:00.00]` tự chuyển lời tĩnh gọn sạch), chế độ **Ngắm cảnh (Zen Mode)** hòa quyện nền tự nhiên (*V153*), kèm **marquee chữ vô tận** mượt trên mọi kích thước màn hình. |
| **◎ Art Stage & Outrun PC** | Đĩa than tròn quay thật, bóng xếp lớp Hi-Fi, vòng tiến độ `2.5px` bám sát mép bìa, viền sáng *Spatial Glass*, hỗ trợ xoay **Ngang / Dọc** trên iPad. Riêng **PC** có cảnh đường đua **Outrun Sunset** nghiêng nhẹ tự nhiên (`tiltRad = -0.028`). |
| **✦ Obsidian × Liquid Glass** | Đổi qua lại giữa **Atelier Obsidian** sang tối và **Liquid Glass** trong suốt, animation **Studio top-down / Playlist bottom-up** mượt trên mobile/tablet (`<= 1180px`) và chuyển cảnh riêng từng hệ máy (*V151*). |
| **◆ Tối ưu đa nền tảng** | Tự thích nghi từ **Mobile** (`≤ 599px`), **Tablet / iPad Pro 13** (`600–1180px`) đến **PC** (`≥ 1181px`), giữ khóa dọc cảm ứng (`#portraitLockOverlay`) và có **Document PiP** nổi riêng trên desktop. |
| **■ Local-first & Riêng tư** | Toàn bộ thư viện nhạc, ảnh bìa và lời `.lrc` lưu thẳng trong **IndexedDB** & `localStorage` của trình duyệt — **0 CDN ngoài**, hoạt động **100% offline**. Kèm sẵn bài demo **Hong Kong (feat. 王菲季候風) — The Weeknd** khi mở lần đầu. |

## ✦ Mở nhanh & trải nghiệm

1. Truy cập [**phuz-nguyn.github.io/noctune-studio**](https://phuz-nguyn.github.io/noctune-studio/) (kéo làm mới nếu từng mở bản cũ để nhận cache `noctune-studio-v154`).
2. Nghe thử ngay bài **demo mặc định** (có sẵn ảnh bìa và lời `.lrc` đồng bộ).
3. Nhấn `+ Chọn Nhạc` hoặc kéo thả cả thư mục **MP3 / WAV / FLAC / M4A / OGG + `.lrc`** vào cửa sổ để xây thư viện riêng.
4. *(Khuyên dùng trên Android Chrome)* Bấm **⋮ → Cài đặt ứng dụng / Thêm vào màn hình chính** để dùng như app PWA offline.

## ✦ Điểm mới gần đây (`V151` → `V154`)

<details open>
<summary><b>Xem nhanh thay đổi bản hiện tại</b></summary>

- **`V154`** — Bật heartbeat nền nhẹ 1s trong `window.__ctxCore` (không bị dừng khi ẩn tab / tắt màn hình điện thoại) để tiếp tục học lượt nghe trọn, bỏ qua & thời lượng phiên; nâng cache PWA lên `noctune-studio-v154`.
- **`V153`** — Hòa quyện tự nhiên khung lời **Zen Lyric Banner** & **đồng hồ** (radial vignette) trên mọi thiết bị; chỉnh góc nghiêng nhẹ `tiltRad = -0.028` (~`-1.6°`) cho đường đua Outrun trên PC.
- **`V151`** — Thêm animation **Studio top-down** & **Playlist bottom-up** mượt cho mobile/tablet (`<= 1180px`) cùng chuyển động mượt trên PC (`> 1180px`).

Toàn bộ lịch sử chi tiết từ `G0.1` → **V154**, danh sách `localStorage` và quy tắc kỹ thuật xem tại [`noctune_studio_changelog_handoff.md`](./noctune_studio_changelog_handoff.md).

</details>

## ✦ Cấu trúc repo

```text
noctune-studio/
├── index.html                          # Toàn bộ giao diện & Web Audio engine (single-file, V154)
├── sw.js                               # Service Worker cache PWA (noctune-studio-v154, bỏ qua Range/MP3 stream)
├── manifest.json                       # Cấu hình PWA & biểu tượng ứng dụng
├── icon-192.png                        # Icon 192×192
├── icon-512.png                        # Icon 512×512
├── README.md                           # Giới thiệu & hướng dẫn trên GitHub
├── noctune_studio_changelog_handoff.md # Nhật ký đầy đủ & quy tắc bàn giao
└── demo/
    ├── demo.mp3                        # Nhạc demo mặc định (tách riêng để index.html nhẹ)
    ├── demo.lrc                        # Lời đồng bộ cho bài demo
    └── demo-cover.jpg                  # Ảnh bìa tách từ ID3
```

---

<p align="center">
  <sub><b>Noctune Studio v154</b> · Offline-first Web Audio Player · Built for 2 AM listening by <a href="https://github.com/phuz-nguyn">phuz-nguyn</a></sub>
</p>
