@echo off
REM Installation & Setup Verification Script for Windows

echo ================================
echo Multi-Model Chatbot - Setup Check
echo ================================
echo.

REM Check Node.js
echo [*] Checking Node.js...
where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
    echo   Node.js: %NODE_VERSION%
) else (
    echo   [X] Node.js not found. Please install from nodejs.org
    exit /b 1
)

REM Check npm
echo.
echo [*] Checking npm...
where npm >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i
    echo   npm: %NPM_VERSION%
) else (
    echo   [X] npm not found.
    exit /b 1
)

REM Check .env file
echo.
echo [*] Checking .env file...
if exist ".env" (
    findstr /M "GROQ_API_KEY" .env >nul 2>nul
    if %ERRORLEVEL% EQU 0 (
        echo   .env file found with GROQ_API_KEY
    ) else (
        echo   [X] .env file exists but missing GROQ_API_KEY
        echo   Add your key: GROQ_API_KEY=your_key_here
    )
) else (
    echo   [X] .env file not found
    echo   Create .env with: GROQ_API_KEY=your_key_here
    exit /b 1
)

REM Check node_modules
echo.
echo [*] Checking dependencies...
if exist "node_modules" (
    echo   node_modules directory found
) else (
    echo   [X] node_modules not found. Run: npm install
    exit /b 1
)

REM Check key files
echo.
echo [*] Checking project files...
set FILES[0]=server.js
set FILES[1]=package.json
set FILES[2]=public\index.html
set FILES[3]=public\script.js

for %%F in (!FILES[*]!) do (
    if exist "%%F" (
        echo   [+] %%F
    ) else (
        echo   [X] Missing: %%F
        exit /b 1
    )
)

REM Check documentation
echo.
echo [*] Checking documentation...
set DOCS[0]=README.md
set DOCS[1]=QUICK_START.md
set DOCS[2]=DEPLOYMENT.md
set DOCS[3]=CONFIG.md
set DOCS[4]=FEATURES.md
set DOCS[5]=DEVELOPERS.md

for %%D in (!DOCS[*]!) do (
    if exist "%%D" (
        echo   [+] %%D
    ) else (
        echo   [X] Missing: %%D
    )
)

echo.
echo ================================
echo [+] Setup Complete!
echo ================================
echo.
echo Next steps:
echo 1. Verify GROQ_API_KEY in .env
echo 2. Run: npm start
echo 3. Open: http://localhost:3000
echo.
echo For help, see: START_HERE.md
echo.
pause
