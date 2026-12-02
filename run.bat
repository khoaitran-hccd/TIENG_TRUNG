@echo off
chcp 65001 > nul
title HANZIPATH — Nền Tảng Học Tiếng Trung

echo =====================================================================
echo               HANZIPATH — NỀN TẢNG HỌC TIẾNG TRUNG
echo                 (Học từ con số 0 đến HSK 3)
echo =====================================================================
echo.
echo [1/3] Đang kiểm tra cơ sở dữ liệu SQLite...
if exist "prisma\dev.db" goto DB_OK
echo     Khởi tạo cơ sở dữ liệu và nạp giáo trình lần đầu...
call cmd /c "npx prisma db push"
call cmd /c "npx tsx prisma/seed/index.ts"
:DB_OK
echo     Cơ sở dữ liệu sẵn sàng!

echo.
echo [2/3] Đang khởi động máy chủ học tập HANZIPATH (Turbopack siêu tốc)...
echo.
echo ---------------------------------------------------------------------
echo  Hệ thống đang chạy trên: http://localhost:3000
echo  Mẹo: Nhấn Ctrl + Click vào đường dẫn trên hoặc mở trình duyệt Chrome/Edge
echo  Để tắt ứng dụng, nhấn tổ hợp phím Ctrl + C tại cửa sổ này.
echo ---------------------------------------------------------------------
echo.
call cmd /c "npm run dev"
pause
