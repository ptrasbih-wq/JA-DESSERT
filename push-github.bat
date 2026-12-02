@echo off
setlocal EnableDelayedExpansion
chcp 65001 >nul

:: Pindah ke folder project tempat file .bat ini berada
cd /d "%~dp0"

set "TARGET_REPO=https://github.com/ptrasbih-wq/JA-DESSERT.git"

echo ============================================================
echo        JIHAN DESSERT - PUSH PROJECT KE GITHUB (.BAT)
echo ============================================================
echo Folder Project : %cd%
echo Target GitHub  : %TARGET_REPO%
echo.

:: 1. Cek apakah Git sudah terinstall
where git >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Git belum terinstall atau belum masuk ke PATH Windows.
    echo Silakan download dan install Git dari: https://git-scm.com/downloads
    echo.
    pause
    exit /b 1
)

:: 2. Inisialisasi Git jika folder belum menjadi repository Git
if not exist ".git" (
    echo [INFO] Menjalankan git init...
    git init
    if errorlevel 1 (
        echo [ERROR] Gagal menjalankan git init.
        pause
        exit /b 1
    )
    git branch -M main
    echo [OK] Repository Git berhasil diinisialisasi ^(branch: main^).
    echo.
)

:: 3. Cek konfigurasi user.name dan user.email Git
for /f "delims=" %%i in ('git config user.name 2^>nul') do set "GIT_NAME=%%i"
if "%GIT_NAME%"=="" (
    echo [SETUP] Nama Git belum diatur ^(hanya ditanyakan sekali^).
    set /p "GIT_NAME=Masukkan Nama Anda [contoh: ptrasbih-wq]: "
    if "!GIT_NAME!"=="" (
        echo [ERROR] Nama tidak boleh kosong.
        pause
        exit /b 1
    )
    git config user.name "!GIT_NAME!"
)

for /f "delims=" %%i in ('git config user.email 2^>nul') do set "GIT_EMAIL=%%i"
if "%GIT_EMAIL%"=="" (
    echo [SETUP] Email GitHub belum diatur ^(hanya ditanyakan sekali^).
    set /p "GIT_EMAIL=Masukkan Email akun GitHub Anda: "
    if "!GIT_EMAIL!"=="" (
        echo [ERROR] Email tidak boleh kosong.
        pause
        exit /b 1
    )
    git config user.email "!GIT_EMAIL!"
)

:: 4. Pastikan Remote Repository GitHub (origin) terhubung ke TARGET_REPO
set "ORIGIN_URL="
for /f "delims=" %%i in ('git remote get-url origin 2^>nul') do set "ORIGIN_URL=%%i"

if "%ORIGIN_URL%"=="" (
    echo [INFO] Menghubungkan remote origin ke %TARGET_REPO%...
    git remote add origin "%TARGET_REPO%"
    if errorlevel 1 (
        echo [ERROR] Gagal menambahkan remote origin.
        pause
        exit /b 1
    )
    echo [OK] Remote origin terhubung.
    echo.
) else if /i not "%ORIGIN_URL%"=="%TARGET_REPO%" (
    echo [INFO] Memperbarui remote origin ke %TARGET_REPO%...
    git remote set-url origin "%TARGET_REPO%"
    echo [OK] Remote origin diperbarui.
    echo.
) else (
    echo [INFO] Remote origin sudah terhubung: %TARGET_REPO%
    echo.
)

:: 5. Pastikan berada di branch main
git branch -M main

:: 6. Stage semua file
echo [PROSES] Menambahkan seluruh file project ^(git add .^)...
git add .

:: 7. Cek apakah ada perubahan untuk di-commit
set "HAS_CHANGES="
for /f "delims=" %%i in ('git status --porcelain') do set "HAS_CHANGES=1"

if defined HAS_CHANGES (
    echo.
    set "COMMIT_MSG="
    set /p "COMMIT_MSG=Masukkan pesan commit [Enter = Initial commit Jihan Dessert]: "
    if "!COMMIT_MSG!"=="" set "COMMIT_MSG=Initial commit Jihan Dessert"

    echo [PROSES] Melakukan commit: "!COMMIT_MSG!"...
    git commit -m "!COMMIT_MSG!"
    if errorlevel 1 (
        echo [ERROR] Commit gagal.
        pause
        exit /b 1
    )
) else (
    echo [INFO] Tidak ada perubahan baru untuk di-commit.
)

:: Pastikan minimal sudah ada 1 commit sebelum push
git rev-parse --verify HEAD >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Belum ada commit yang bisa di-push.
    pause
    exit /b 1
)

:: 8. Push ke GitHub
echo.
echo [PROSES] Mengunggah project ke GitHub ^(%TARGET_REPO% -> branch main^)...
git push -u origin main

if errorlevel 1 (
    echo.
    echo ============================================================
    echo [GAGAL] Push ke GitHub gagal!
    echo ============================================================
    echo Kemungkinan penyebab dan solusinya:
    echo 1. Login GitHub belum selesai - silakan selesaikan login pada popup Git Credential Manager / browser.
    echo 2. Akun GitHub yang login bukan pemilik/kolaborator repo ptrasbih-wq/JA-DESSERT.
    echo 3. Jika repository GitHub sudah ada commit berbeda, jalankan:
    echo    git pull origin main --allow-unrelated-histories
    echo.
    pause
    exit /b 1
)

echo.
echo ============================================================
echo [BERHASIL] Project Jihan Dessert berhasil di-push ke GitHub!
echo Repository : %TARGET_REPO%
echo Branch     : main
echo ============================================================
echo.
pause
