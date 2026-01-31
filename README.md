# ⚡ SpeedType - Futuristic Typing Speed Test

Zamonaviy, animatsiyali va futurustik dizaynli typing speed test vebsayt.

## 🎨 Xususiyatlari

- **Futurustik Dizayn**: Gradient ranglar, glassmorphism effektlar
- **Animatsiyalar**: Smooth transitions, pulse effektlar, gradient text
- **Real-time Stats**: WPM va accuracy hisoblash
- **Flexible Timing**: 15s, 30s, 60s, 2 minutga tes
- **Responsive**: Barcha qurilmalarda ishlaydi

## 🚀 Ishlatish

### Lokal Ishlatish
Shunchaki `index.html` faylni brauzer bilan oching:
```bash
open index.html  # macOS
start index.html # Windows
xdg-open index.html # Linux
```

### Docker Orqali

**Docker bilan:**
```bash
docker build -t speedtype .
docker run -p 80:80 speedtype
```

Keyin brauzer bilan `http://localhost` ga o'ting.

**Docker Compose bilan (o'z-o'zidan):**
```bash
docker-compose up -d
```

Kontейner to'xtattish:
```bash
docker-compose down
```

## 📊 Xolati Ko'rish

```bash
docker ps  # Ishlaydigan konteynerlar
docker logs speedtype-app  # Loglar
docker stats speedtype-app  # Resurslari
```

## 🔧 Konfiguratsiya

### Nginx Port O'zgartirish
`docker-compose.yml` faylida `ports` qiymatini o'zgartiring:
```yaml
ports:
  - "8080:80"  # 8080 portida
```

### Custom Domain
Nginx konfiguratsiyasida `server_name` ni o'zgartiring:
```nginx
server_name yourdomain.com;
```

## 📁 Fayl Tuzilishi

```
latif/
├── index.html          # HTML markup
├── styles.css          # CSS stillar va animatsiyalar
├── script.js           # Typing test logikasi
├── Dockerfile          # Docker image konfiguratsiyasi
├── docker-compose.yml  # Docker Compose konfiguratsiyasi
├── nginx.conf          # Nginx veb-serveri konfiguratsiyasi
├── .dockerignore        # Docker build uchun ignore fayllar
└── README.md           # Bu fayl
```

## 🎮 O'yinni Boshqarish

| Tugma | Amal |
|-------|------|
| `Typing` | Tezlik va aniqlikni tekshirish |
| `Reset` | O'yinni qayta boshlash |
| `Escape` | Tez reset |
| `Time Select` | Vaqtni o'zgartirish |

## 📈 Stats Tushuntirishi

- **WPM (Words Per Minute)**: Daqiqada yozadigan so'zlar soni
- **ACC (Accuracy)**: To'g'ri yozilgan belgilar foizi
- **Characters**: Jami to'g'ri yozilgan belgilar
- **Time**: Test davomiyligi

## 🔐 Xavfsizlik

- GZIP siqish aktivlashtirilgan
- Security headers (X-Frame-Options, X-XSS-Protection, va boshqalar)
- Health check aktivlashtirilgan
- Non-root container

## 📱 Responsive Dizayn

- 🖥️ Desktop - To'liq xususiyatlar
- 💻 Tablet - Optimized layout
- 📱 Mobile - Touch-friendly interfeys

## 🐛 Muammolar

Agar muammo bo'lsa:
```bash
# Container log ko'rish
docker logs speedtype-app -f

# Container regenerate qilish
docker-compose down
docker-compose up -d --build
```

## 📝 Litsenziya

MIT License - Erkin ishlatish uchun

---

**Qo'shimcha Resurslar:**
- [Nginx Documentation](https://nginx.org/)
- [Docker Documentation](https://docs.docker.com/)
- [MDN Web Docs](https://developer.mozilla.org/)
