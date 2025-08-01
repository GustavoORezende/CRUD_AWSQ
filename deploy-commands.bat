@echo off
echo 🚀 Fazendo deploy do projeto...
echo.
echo ⚠️  IMPORTANTE: Substitua SEU-USUARIO pelo seu username do GitHub!
echo.
echo Executando comandos:
echo.

git remote add origin https://github.com/SEU-USUARIO/crud-animais-educativo.git
git push -u origin main

echo.
echo ✅ Deploy concluído!
echo.
echo 📋 Próximos passos:
echo 1. Vá para: https://github.com/SEU-USUARIO/crud-animais-educativo
echo 2. Clique em Settings
echo 3. Role até Pages
echo 4. Source: Deploy from a branch
echo 5. Branch: main
echo 6. Pasta: / (root)
echo 7. Save
echo.
echo 🌐 Sua aplicação estará em:
echo https://SEU-USUARIO.github.io/crud-animais-educativo
echo.
pause