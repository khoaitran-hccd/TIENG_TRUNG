@echo off
chcp 65001 > nul
cd /d "%~dp0"
title HANZIPATH - Phiên Bản Tối Ưu Tốc Độ

echo =====================================================================
echo        HANZIPATH - CHẾ ĐỘ PRODUCTION (TỐC ĐỘ TỐI ĐA, KHÔNG ĐỢI)
echo =====================================================================
echo.
echo [1/4] Kiểm tra tệp cấu hình môi trường (.env)...
if exist ".env" goto ENV_OK
echo     Tạo tệp .env mặc định cho SQLite...
(
echo DATABASE_URL="file:./dev.db"
echo AI_API_KEY=""
echo AI_PROVIDER="gemini"
echo AI_MODEL="gemini-2.0-flash"
) > .env
:ENV_OK
echo     Cấu hình môi trường sẵn sàng!

echo.
echo [2/4] Kiểm tra thư viện Node.js (node_modules)...
if exist "node_modules\.bin\next.cmd" goto DEPS_OK
echo     Chưa cài đặt thư viện. Đang chạy npm install (chỉ cần làm 1 lần)...
call npm.cmd install
if errorlevel 1 goto ERROR_EXIT
:DEPS_OK
echo     Thư viện sẵn sàng!

echo.
echo [3/4] Kiểm tra cơ sở dữ liệu SQLite...
if exist "node_modules\.prisma\client\index.js" goto PRISMA_CLIENT_OK
echo     Đang tạo Prisma Client...
call npx.cmd prisma generate
if errorlevel 1 goto ERROR_EXIT
:PRISMA_CLIENT_OK
if exist "prisma\dev.db" goto DB_PROD_OK
echo     Khởi tạo cơ sở dữ liệu và nạp giáo trình lần đầu...
call npx.cmd prisma db push
if errorlevel 1 goto ERROR_EXIT
call npx.cmd tsx prisma/seed/index.ts
if errorlevel 1 goto ERROR_EXIT
:DB_PROD_OK
echo     Cơ sở dữ liệu sẵn sàng!

echo.
echo [4/4] Kiểm tra bản dựng tối ưu...
if exist ".next\BUILD_ID" goto BUILD_READY
echo     Đang biên dịch ứng dụng lần đầu, vui lòng đợi giây lát...
call npm.cmd run build
if errorlevel 1 goto ERROR_EXIT
:BUILD_READY
echo     Bản dựng sẵn sàng!

echo.
echo ---------------------------------------------------------------------
echo  Hệ thống đang chạy trên: http://localhost:3000
echo  Mọi trang bài học, chữ viết, pinyin sẽ phản hồi ngay lập tức (0ms delay)!
echo  Để tắt ứng dụng, nhấn tổ hợp phím Ctrl + C tại cửa sổ này.
echo ---------------------------------------------------------------------
echo.
call npm.cmd run start
goto END

:ERROR_EXIT
echo.
echo [LỖI] Quá trình khởi tạo gặp sự cố. Vui lòng kiểm tra thông báo phía trên.

:END
pause
