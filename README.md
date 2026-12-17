# ATELIER PORTFOLIO — Personal Identity & CV Portfolio (React + Vite)

Portfolio & CV cá nhân xây dựng bằng **React 19 + Vite**, sử dụng ngôn ngữ thiết kế tối giản lưới **Swiss Minimalist** (Warm Cream / Klein Chalk / Dark Matte, `0px` bo góc, song ngữ VI/EN) để giới thiệu chân dung cá nhân đa ngành (**Giảng dạy · Thiết kế · Lập trình · Game Dev**) kèm **bảng CV chuẩn in A4**.

---

## 1. Chạy thử trên máy (Local Dev)

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://127.0.0.1:5179`.

---

## 2. Điền thông tin cá nhân, CV & thêm dự án mới

Mọi nội dung hiển thị đều nằm gọn trong **1 file duy nhất**:
- [`src/data/portfolioData.js`](src/data/portfolioData.js)

Bạn chỉ cần sửa:
1. **`PROFILE`**: Họ tên (`fullName`), chức danh tổng hợp (`syntheticTitle`), giới thiệu bản thân (`bioIntro`), SĐT, Email, Website, 4 trụ cột chuyên môn và mạng xã hội.
2. **`CV_DATA`**: Tóm tắt bản thân (`summary`), kinh nghiệm giảng dạy / làm việc (`experience`), học vấn (`education`), 4 nhóm kỹ năng (`skillGroups`), ngoại ngữ & nguyên tắc.
3. **`PROJECTS`**: Cập nhật các dự án thật trong 4 nhóm (`teaching`, `design`, `engineering`, `gamedev`) và đổi `isTemplate: false`.

### Thêm ảnh chân dung, ảnh dự án & file CV PDF
- **Ảnh chân dung (3:4):** Thả file vào `public/media/avatar.jpg` -> đổi `avatarPath: './media/avatar.jpg'`.
- **Ảnh bìa dự án:** Thả file vào `public/media/` -> khai báo `coverImage: './media/ten-anh.png'`.
- **Xuất CV PDF:** Bấm trực tiếp nút **In / Lưu CV PDF (A4)** trên trang (đã tối ưu `@media print`), hoặc thả file vào `public/media/cv.pdf` và bật `cvAvailable: true`.

---

## 3. Deploy miễn phí 100% lên GitHub Pages (`0 VNĐ`)

Repo đã cấu hình sẵn `base: './'` trong `vite.config.js` và GitHub Actions workflow tại `.github/workflows/deploy.yml`:

1. Push repo lên GitHub nhánh `main`.
2. Vào **Settings -> Pages -> Build and deployment -> Source**, chọn **GitHub Actions**.
3. Sau ~1 phút, trang Portfolio + CV của bạn sẽ hoạt động tại `https://<USERNAME>.github.io/<REPO_NAME>/`.
