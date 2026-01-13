# 🦸‍♂️ Hero Manager - Quản lý Anh hùng

Ứng dụng quản lý danh sách anh hùng được xây dựng với Angular 17+ và Signals, sử dụng các tính năng hiện đại nhất của Angular.

![Hero Manager Screenshot](https://via.placeholder.com/800x400/667eea/ffffff?text=Hero+Manager+App)

## ✨ Tính năng

### 🔍 Tìm kiếm & Lọc nâng cao
- Tìm kiếm theo tên, năng lực, đội, địa điểm
- Lọc theo trạng thái (Hoạt động/Không hoạt động/Nghỉ hưu)
- Sắp xếp theo tên, cấp độ, đánh giá, ngày gia nhập

### 📊 Thống kê thời gian thực
- Tổng số anh hùng
- Số anh hùng đang hoạt động
- Cấp độ trung bình
- Đánh giá trung bình

### 🦸‍♂️ Quản lý thông tin chi tiết
- **Thông tin cơ bản**: Tên, mô tả
- **Cấp độ**: Từ 1-100
- **Đánh giá**: Hệ thống 5 sao
- **Trạng thái**: Hoạt động/Không hoạt động/Nghỉ hưu
- **Tổ chức**: Đội/Nhóm anh hùng
- **Địa điểm**: Nơi hoạt động
- **Avatar**: Hình ảnh đại diện

### 💾 Lưu trữ dữ liệu
- Tự động lưu vào localStorage
- Khôi phục dữ liệu khi tải lại trang
- Không mất dữ liệu khi đóng trình duyệt

### 🎨 Giao diện hiện đại
- **Design**: Glass morphism với gradient đẹp mắt
- **Animations**: Smooth transitions và hover effects
- **Responsive**: Tối ưu cho mọi thiết bị
- **UX**: Intuitive và user-friendly

## 🛠️ Công nghệ sử dụng

- **Angular 17+** - Framework chính
- **TypeScript** - Ngôn ngữ lập trình
- **Angular Signals** - State management hiện đại
- **CSS3** - Styling với animations
- **HTML5** - Semantic markup
- **LocalStorage** - Client-side storage

## 📋 Yêu cầu hệ thống

- Node.js 18+ 
- npm 9+
- Angular CLI 17+

## 🚀 Cài đặt và chạy

### 1. Clone repository
```bash
git clone https://github.com/DYBInh2k5/Hero-Manager.git
cd Hero-Manager
```

### 2. Cài đặt dependencies
```bash
npm install
```

### 3. Chạy development server
```bash
ng serve
```

### 4. Mở trình duyệt
Truy cập `http://localhost:4200`

## 📦 Build production

```bash
# Build cho production
ng build

# Build với optimization
ng build --prod
```

## 🧪 Testing

```bash
# Chạy unit tests
ng test

# Chạy e2e tests
ng e2e
```

## 📁 Cấu trúc dự án

```
hero-manager/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── hero-form/          # Form thêm/sửa anh hùng
│   │   │   ├── hero-list/          # Danh sách anh hùng
│   │   │   └── hero-search/        # Tìm kiếm & lọc
│   │   ├── models/
│   │   │   └── hero.model.ts       # Interface và types
│   │   ├── services/
│   │   │   └── hero.service.ts     # Business logic
│   │   ├── app.ts                  # Root component
│   │   ├── app.html               # Root template
│   │   └── app.css                # Root styles
│   ├── styles.css                 # Global styles
│   └── index.html                 # Entry point
├── README.md
├── package.json
└── angular.json
```

## 🎯 Tính năng chính

### Quản lý Anh hùng
- ➕ **Thêm anh hùng mới** với đầy đủ thông tin
- ✏️ **Chỉnh sửa** thông tin anh hùng
- 🗑️ **Xóa anh hùng** với xác nhận
- 👁️ **Xem chi tiết** với layout đẹp mắt

### Tìm kiếm & Lọc
- 🔍 **Tìm kiếm real-time** theo nhiều trường
- 📊 **Lọc theo trạng thái** hoạt động
- 🔄 **Sắp xếp** theo nhiều tiêu chí
- 📈 **Thống kê** cập nhật tự động

### Giao diện người dùng
- 🎨 **Modern UI** với glass morphism
- 📱 **Responsive design** cho mobile
- ⚡ **Smooth animations** và transitions
- 🌈 **Gradient backgrounds** đẹp mắt

## 🔧 Cấu hình

### Environment Variables
Không cần cấu hình environment variables cho phiên bản hiện tại.

### LocalStorage
Ứng dụng sử dụng localStorage với key: `hero-manager-data`

## 🤝 Đóng góp

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

## 👨‍💻 Tác giả

- **Developer** - DYBInh2k5
- **GitHub** - [@DYBInh2k5](https://github.com/DYBInh2k5)
- **Repository** - [Hero-Manager](https://github.com/DYBInh2k5/Hero-Manager)

## 🙏 Acknowledgments

- Angular Team cho framework tuyệt vời
- Community Angular Việt Nam
- Inspiration từ các superhero movies

## 📞 Liên hệ

Nếu bạn có câu hỏi hoặc góp ý, hãy tạo issue hoặc liên hệ trực tiếp.

---

⭐ **Nếu project này hữu ích, hãy cho một star nhé!** ⭐