# 🚀 Guia de Deploy

## 📋 Pré-requisitos

1. Conta no GitHub
2. Git configurado localmente

## 🔗 Subindo para o GitHub

1. **Crie um repositório no GitHub:**
   - Acesse [github.com](https://github.com)
   - Clique em "New repository"
   - Nome: `crud-animais-educativo`
   - Deixe público
   - NÃO inicialize com README (já temos um)

2. **Conecte o repositório local:**
```bash
git remote add origin https://github.com/SEU-USUARIO/crud-animais-educativo.git
git branch -M main
git push -u origin main
```

## 🌐 Deploy com GitHub Pages

1. **No seu repositório GitHub:**
   - Vá em "Settings"
   - Role até "Pages" no menu lateral
   - Em "Source", selecione "Deploy from a branch"
   - Escolha "main" branch
   - Pasta: "/ (root)"
   - Clique "Save"

2. **Aguarde alguns minutos**
   - O GitHub processará o deploy
   - Sua aplicação estará disponível em:
   - `https://SEU-USUARIO.github.io/crud-animais-educativo`

## 🔄 Atualizações Futuras

Para atualizar a aplicação:
```bash
git add .
git commit -m "Descrição da atualização"
git push origin main
```

O GitHub Pages atualizará automaticamente!

## 🌟 Alternativas de Deploy Gratuito

### Netlify
1. Acesse [netlify.com](https://netlify.com)
2. Conecte com GitHub
3. Selecione o repositório
4. Deploy automático!

### Vercel
1. Acesse [vercel.com](https://vercel.com)
2. Importe do GitHub
3. Deploy instantâneo!

### GitHub Codespaces
- Desenvolvimento e teste na nuvem
- Acesso direto pelo GitHub

---

✅ **Projeto pronto para deploy!** Siga os passos acima para colocar sua aplicação online.