# Hướng dẫn bật trang Admin với Supabase

## Bước 1: Tạo Project trên Supabase
1. Đăng nhập vào [https://supabase.com](https://supabase.com) và tạo 1 project mới (Free plan).
2. Vào **Project Settings → API** (hoặc **Connect**) để lấy:
   - `Project URL` $\rightarrow$ dán vào `VITE_SUPABASE_URL`
   - `anon public key` $\rightarrow$ dán vào `VITE_SUPABASE_ANON_KEY`

## Bước 2: Tạo file `.env.local` ở local
Copy file `.env.example` thành `.env.local` ngay tại `D:\portfolio\.env.local`:

```env
VITE_SUPABASE_URL=https://xxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
VITE_ADMIN_EMAIL=tantainguyen5342@gmail.com
```

> File `.env.local` đã nằm trong `.gitignore`, không bị push lên GitHub.  
> Khi deploy lên Cloudflare Pages sau này, bạn thêm 3 biến môi trường này vào **Settings → Environment variables** của Cloudflare Pages.

## Bước 3: Tạo bảng & khóa bảo mật RLS
1. Trong Supabase Dashboard, vào **SQL Editor → New query**.
2. Copy toàn bộ nội dung file `supabase/schema.sql` dán vào rồi bấm **Run**.
   - Script sẽ tạo bảng `portfolio_projects`, `portfolio_site_data`, bucket `portfolio-assets` (lưu CV PDF), và rule **RLS chỉ cho phép đúng email `tantainguyen5342@gmail.com` thêm/sửa/xóa**.

## Bước 4: Tạo tài khoản đăng nhập cho riêng bạn & khóa đăng ký mới
1. Vào **Authentication → Users → Add user → Create new user**:
   - Email: `tantainguyen5342@gmail.com` (khớp với `VITE_ADMIN_EMAIL` và hàm `is_portfolio_owner()` trong `supabase/schema.sql`).
   - Nhập mật khẩu mạnh của bạn.
2. Vào **Authentication → Sign In / Providers (hoặc Settings)** và **tắt** tùy chọn **Allow new users to sign up** để người ngoài không thể tự đăng ký tài khoản.

## Bước 5: Chạy thử ở local
```bash
npm run dev
```
1. Mở trang chủ: `http://localhost:5173/`
2. Mở trang quản trị: `http://localhost:5173/admin`
3. Đăng nhập bằng tài khoản vừa tạo, sau đó bấm nút **"Đồng bộ bản gốc lên DB"** để đẩy 5 dự án và thông tin hiện tại lên Supabase. Từ đó bạn có thể thêm/sửa/ẩn/xóa dự án, sửa kỹ năng, kinh nghiệm, và upload CV PDF trực tiếp.

## Bước 6: Cấu hình trên Cloudflare Pages
1. Trong Cloudflare Pages Dashboard $\rightarrow$ chọn project của bạn $\rightarrow$ **Settings → Builds & deployments**:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
2. Vào **Settings → Variables and Secrets (Environment variables)**, thêm cho **Production** (và **Preview** nếu cần):
   - `VITE_SUPABASE_URL` = URL project Supabase của bạn
   - `VITE_SUPABASE_PUBLISHABLE_KEY` = Publishable key (`sb_publishable_...`) hoặc `anon public` key
   - `VITE_ADMIN_EMAIL` = `tantainguyen5342@gmail.com`
3. Lưu biến môi trường xong thì vào **Deployments → Retry deployment** (hoặc push commit mới) để Cloudflare Pages build lại với biến môi trường mới.
4. Dự án đã có sẵn `public/_redirects` (`/* /index.html 200`) để mở trực tiếp `/admin` không bị 404 và `public/_headers` chặn Google index trang `/admin`.

