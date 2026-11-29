@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Ponto da Mesa - Sistema de pedidos
echo Ao aparecer "Started RestauranteApplication", abra http://localhost:8080
echo Para encerrar, pressione Ctrl+C nesta janela.
echo.
if exist "target\ponto-da-mesa-1.0.0.jar" (
  java -jar "target\ponto-da-mesa-1.0.0.jar"
) else (
  call mvnw.cmd spring-boot:run
)
pause
