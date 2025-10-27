# 🏋️ FitPower Gym - Website

Website moderno de academia com Next.js, TypeScript e Tailwind CSS.

## 🚀 Como Usar

### 1️⃣ Extrair o projeto
Extraia a pasta `fitpower-gym-final` no seu computador.

### 2️⃣ Abrir no VS Code
```bash
cd fitpower-gym-final
code .
```

### 3️⃣ Instalar dependências
Abra o terminal no VS Code (Ctrl + ` ou Cmd + `) e execute:
```bash
npm install
```

### 4️⃣ Rodar o projeto
```bash
npm run dev
```

### 5️⃣ Abrir no navegador
Acesse: **http://localhost:3000**

## ✨ Recursos

- ✅ Design moderno com Tailwind CSS
- ✅ Paleta laranja (#ff7700) + preto
- ✅ Google Fonts (Bebas Neue + Inter)
- ✅ 100% Responsivo
- ✅ Animações suaves
- ✅ Seções: Hero, Sobre, Serviços, Planos, Contato
- ✅ Navbar com scroll effect
- ✅ Menu mobile funcional

## 🎨 Personalizar

### Cores
Edite `tailwind.config.ts`:
```typescript
colors: {
  primary: '#ff7700',  // Laranja
  secondary: '#1a1a1a', // Preto
}
```

### Conteúdo
Edite `app/page.tsx` - todo o conteúdo está lá!

## 📦 Deploy

### Vercel (Recomendado)
1. Acesse [vercel.com](https://vercel.com)
2. Conecte seu GitHub
3. Importe este repositório
4. Deploy automático! 🚀

### GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin SEU_REPOSITORIO
git push -u origin main
```

## 🆘 Problemas?

Se tiver algum erro, tente:
```bash
rm -rf node_modules .next
npm install
npm run dev
```

---

💪 Feito com amor para transformar vidas através do fitness!
