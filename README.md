# GP Studio Showcase System

Hệ thống **trưng bày giao diện sáng tạo 60 FPS** của **GP DIGITAL (Nguyễn Phan Gia Phát)** — hỗ trợ đa ngôn ngữ **VI / EN / JA**, hiệu ứng Canvas ParticleField, **Interactive 3D Globe**, custom dual-glow cursor và **Live Preview Modal** cho phép đổi bảng màu & kích thước Desktop/Mobile trực tiếp.

## Bộ sưu tập 6 Template
1. **Obsidian Cyber** — Portfolio & AI Engineer
2. **Bento Studio** — Creative Agency
3. **Glassmorphism Pro** — Modern SaaS
4. **Swiss Editorial** — Design Editorial
5. **Aurora SaaS** — Product Launch
6. **Warm Luxury** — Brand & Hospitality

## Cấu trúc thư mục
```text
gp-studio-showcase/
├── public/              # Assets tĩnh (logo, avatar, banner, _redirects)
├── src/                 # React 19 + Vite 6 + Tailwind v4 + Framer Motion
├── Dockerfile           # Multi-stage Node 22 build + Nginx 1.27 static server
├── vercel.json          # SPA rewrite & cache headers
└── vite.config.ts       # Dev port 5176 + manualChunks
```

## 1. Chạy phát triển Local
```bash
npm install
npm run dev
```
Truy cập `http://localhost:5176`.

Kiểm tra type & build production:
```bash
npm run typecheck
npm run build
npm run preview
```

## 2. Triển khai bằng Docker (Nginx)
```bash
docker build -t gp-studio-showcase .
docker run -d -p 8080:80 --name gp-studio-showcase gp-studio-showcase
```
Truy cập `http://localhost:8080`.

## 3. Triển khai lên Vercel / Netlify
- **Vercel:** Push repo lên GitHub → Import Project (`Framework: Vite`, `Build: npm run build`, `Output: dist`). `vercel.json` đã cấu hình sẵn SPA rewrite & cache headers.
- **Netlify:** `Build command: npm run build`, `Publish directory: dist`. File `public/_redirects` đã có `/* /index.html 200`.

## Liên hệ GP DIGITAL
- **Founder:** Nguyễn Phan Gia Phát
- **Hotline / Zalo:** [0915 478 788](https://zalo.me/0915478788)
- **Email:** [phatgia210406@gmail.com](mailto:phatgia210406@gmail.com)
- **Facebook:** [GP DIGITAL](https://www.facebook.com/share/1Fe2fcXYem/?mibextid=wwXIfr)
- **LinkedIn:** [Nguyễn Phan Gia Phát](https://www.linkedin.com/in/gia-ph%C3%A1t-212229449/)
