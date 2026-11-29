@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Ponto da Mesa - Apresentacao pelo terminal
echo.
if not exist "target\ponto-da-mesa-1.0.0.jar" (
  call mvnw.cmd -DskipTests package
  if errorlevel 1 (
    echo Falha ao compilar. Confira o Java 21 e a conexao com a internet.
    pause
    exit /b 1
  )
)
java -Dfile.encoding=UTF-8 -Dstdout.encoding=UTF-8 -Dstderr.encoding=UTF-8 -jar "target\ponto-da-mesa-1.0.0.jar" --spring.profiles.active=terminal
pause
