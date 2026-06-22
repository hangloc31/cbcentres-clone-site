# CB Centres Backend API

Backend API cho dự án CB Centres Clone - Trung tâm Anh ngữ.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Validation**: Zod

## Cấu trúc thư mục

```
backend/
├── src/
│   ├── controllers/          # Request handlers
│   │   ├── categoryController.ts
│   │   ├── courseController.ts
│   │   ├── branchController.ts
│   │   ├── consultationController.ts
│   │   ├── bannerController.ts
│   │   └── featureController.ts
│   ├── routes/               # API routes
│   │   ├── categoryRoutes.ts
│   │   ├── courseRoutes.ts
│   │   ├── branchRoutes.ts
│   │   ├── consultationRoutes.ts
│   │   ├── bannerRoutes.ts
│   │   ├── featureRoutes.ts
│   │   └── index.ts
│   ├── middleware/           # Express middleware
│   │   └── errorHandler.ts
│   ├── validations/          # Zod schemas
│   │   └── index.ts
│   ├── types/                # TypeScript interfaces
│   │   └── index.ts
│   └── index.ts              # Entry point
├── prisma/
│   ├── schema.prisma         # Database schema
│   └── seed.ts               # Seed data
├── package.json
├── tsconfig.json
└── .env
```

## API Endpoints

### Categories (Danh mục khóa học)

- `GET /api/categories` - Lấy danh sách danh mục
- `GET /api/categories/slug/:slug` - Lấy danh mục theo slug
- `GET /api/categories/:id` - Lấy danh mục theo ID

### Courses (Khóa học)

- `GET /api/courses` - Lấy danh sách khóa học (hỗ trợ query: categoryId, featured, limit)
- `GET /api/courses/featured` - Lấy khóa học nổi bật
- `GET /api/courses/slug/:slug` - Lấy khóa học theo slug
- `GET /api/courses/:id` - Lấy khóa học theo ID

### Branches (Chi nhánh)

- `GET /api/branches` - Lấy danh sách chi nhánh
- `GET /api/branches/city/:city` - Lấy chi nhánh theo thành phố
- `GET /api/branches/:id` - Lấy chi nhánh theo ID

### Consultations (Đăng ký tư vấn)

- `POST /api/consultations` - Tạo yêu cầu tư vấn mới
- `GET /api/consultations` - Lấy danh sách yêu cầu tư vấn (hỗ trợ query: status, page, limit)
- `GET /api/consultations/:id` - Lấy chi tiết yêu cầu tư vấn
- `PUT /api/consultations/:id` - Cập nhật yêu cầu tư vấn

### Banners (Slider banner)

- `GET /api/banners` - Lấy danh sách banner
- `GET /api/banners/active` - Lấy banner đang active

### Features (Tính năng)

- `GET /api/features` - Lấy danh sách tính năng
- `GET /api/features/active` - Lấy tính năng đang active

### Health Check

- `GET /health` - Kiểm tra server status

## Cài đặt và chạy

### 1. Cài đặt dependencies

```bash
cd backend
npm install
```

### 2. Cấu hình database

Tạo file `.env` từ `.env.example`:

```bash
cp .env.example .env
```

Cập nhật `DATABASE_URL` trong file `.env`:

```
DATABASE_URL="postgresql://username:password@localhost:5432/cbcentres_db?schema=public"
```

### 3. Chạy database migrations

```bash
npm run prisma:migrate
```

### 4. Seed data (tạo dữ liệu mẫu)

```bash
npm run prisma:seed
```

### 5. Chạy development server

```bash
npm run dev
```

Server sẽ chạy tại `http://localhost:5000`

## Scripts

- `npm run dev` - Chạy development server với ts-node-dev
- `npm run build` - Build TypeScript
- `npm start` - Chạy production server
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Chạy database migrations
- `npm run prisma:seed` - Seed database với data mẫu
- `npm run prisma:studio` - Mở Prisma Studio (GUI để xem database)

## Database Schema

### Category (Danh mục khóa học)

- id, name, slug, description, image, isActive, order

### Course (Khóa học)

- id, name, slug, description, content, price, duration, ageGroup, image, isActive, isFeatured, categoryId

### Branch (Chi nhánh)

- id, name, address, city, phone, email, image, isActive, order

### Consultation (Đăng ký tư vấn)

- id, fullName, phone, email, courseId, note, status, createdAt, updatedAt

### Banner (Slider banner)

- id, title, subtitle, image, link, buttonText, isActive, order

### Feature (Tính năng)

- id, title, description, icon, image, isActive, order

## Validation

Sử dụng Zod để validate input:

- Consultation: fullName (min 2 chars), phone (10-11 digits), email (optional), courseId (optional), note (optional)

## Error Handling

Tất cả errors đều được handle và trả về JSON response với format:

```json
{
  "success": false,
  "error": "Error message"
}
```

## GIAI ĐOẠN 1 - HOÀN THÀNH ✅

- [x] Database schema design
- [x] Prisma migrations
- [x] Seed data
- [x] RESTful APIs
- [x] Validation với Zod
- [x] Error handling
- [x] CORS configuration
