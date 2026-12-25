# FIND YOURSELF

Khám phá bản thân – Kiến tạo tương lai. Website MBTI và hướng nghiệp cho học sinh THCS, THPT.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # thuật toán chấm điểm và dữ liệu
npm run build && npm start
```

- `src/data`: nội dung (16 nhóm, 40 câu hỏi, 24 nghề, 6 bài đọc). Sửa chữ ở đây.
- `src/lib/scoring.ts`: cách tính điểm. Mỗi câu chia 3 điểm cho hai vế; hòa thì dùng quy ước cố định I, N, F, P.
- `src/components`, `src/app`: giao diện và các trang.
- `public/img`: minh họa 3D. Dựng lại bằng Blender: `cd tools && blender -b -P render.py -- <thư mục> [tên...]`, rồi `node tools/webp.mjs <thư mục>`.

Dữ liệu người dùng chỉ nằm trong localStorage của trình duyệt.
