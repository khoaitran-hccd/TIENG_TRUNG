@echo off
chcp 65001 > nul
title HANZIPATH — Phiên Bản Tối Ưu Tốc Độ

echo =====================================================================
echo        HANZIPATH — CHẾ ĐỘ PRODUCTION (TỐC ĐỘ TỐI ĐA, KHÔNG ĐỢI)
echo =====================================================================
echo.
echo [1/3] Kiểm tra cơ sở dữ liệu SQLite...
if exist "prisma\dev.db" goto DB_PROD_OK
echo     Khởi tạo cơ sở dữ liệu và nạp giáo trình lần đầu...
call cmd /c "npx prisma db push"
call cmd /c "npx tsx prisma/seed/index.ts"
:DB_PROD_OK
echo     Cơ sở dữ liệu sẵn sàng!

echo.
echo [2/3] Kiểm tra bản dựng tối ưu...
if exist ".next\BUILD_ID" goto BUILD_READY
echo     Đang biên dịch ứng dụng lần đầu, vui lòng đợi giây lát...
call cmd /c "npm run build"
:BUILD_READY
echo     Bản dựng sẵn sàng!

echo.
echo [3/3] Khởi chạy máy chủ học tập tốc độ cao...
echo ---------------------------------------------------------------------
echo  Hệ thống đang chạy trên: http://localhost:3000
echo  Mọi trang bài học, chữ viết, pinyin sẽ phản hồi ngay lập tức (0ms delay)!
echo  Để tắt ứng dụng, nhấn tổ hợp phím Ctrl + C tại cửa sổ này.
echo ---------------------------------------------------------------------
echo.
call cmd /c "npm run start"
pause
