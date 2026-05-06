# dummy.uz — Mock API Platform

## O'rnatish

### 1. Composer packages o'rnatish
```bash
composer install
```

### 2. .env fayl yaratish
```bash
cp .env.example .env
```
`.env` faylni o'z sozlamalaringizga moslashtiring:
```
APP_URL=http://dummy.uz
DB_HOST=127.0.0.1
DB_DATABASE=dummy_uz
DB_USERNAME=root
DB_PASSWORD=your_password
```

### 3. Database yaratish
```bash
mysql -u root -p < database/schema.sql
```

### 4. Web server sozlash

**Apache** — `public/.htaccess` allaqachon tayyOR.
`DocumentRoot` ni `public/` papkasiga yo'naltiring.

**Nginx** — `nginx.conf.example` faylni o'zingizga moslang.

### 5. PHP versiyasi
PHP 7.4+ talab qilinadi. Tavsiya: PHP 8.1+

### Fayl tuzilmasi
```
dummy_uz/
├── app/
│   ├── Controllers/      # Auth, Dashboard, ProjectApi
│   ├── Core/             # Database, View
│   ├── Helpers/          # Helper.php (global functions)
│   ├── Middleware/        # AuthMiddleware
│   ├── Models/           # User, Project, Plan
│   └── Routes/           # web.php, api.php
├── config/
│   └── database.php
├── database/
│   └── schema.sql
├── public/               # DocumentRoot
│   ├── index.php
│   ├── .htaccess
│   └── assets/
│       ├── js/app.js     # SPA JavaScript
│       └── favicon.svg
├── resources/
│   └── views/
│       └── layouts/
│           └── app.php   # HTML shell
├── .env.example
├── composer.json
└── nginx.conf.example
```

## API Ishlatish

Har bir loyiha `dummy.uz/p/{slug}` endpointida ishlaydi.

```bash
# GET - ro'yxat
curl https://dummy.uz/p/my-project \
  -H "X-API-Key: dmy_your_key"

# GET - bitta
curl https://dummy.uz/p/my-project/1 \
  -H "X-API-Key: dmy_your_key"

# POST - yangi
curl -X POST https://dummy.uz/p/my-project \
  -H "X-API-Key: dmy_your_key" \
  -H "Content-Type: application/json" \
  -d '{"name":"Ali","city":"Toshkent"}'

# PUT - yangilash
curl -X PUT https://dummy.uz/p/my-project/1 \
  -H "X-API-Key: dmy_your_key" \
  -H "Content-Type: application/json" \
  -d '{"city":"Samarqand"}'

# DELETE
curl -X DELETE https://dummy.uz/p/my-project/1 \
  -H "X-API-Key: dmy_your_key"
```

## Xususiyatlar

- ✅ SPA-like navigation (pushState, no page reload)
- ✅ JWT-free auth (PHP sessions)
- ✅ Barcha so'rovlar `/api/ajax_data` ga JSON ko'rinishida boradi
- ✅ Public API: `dummy.uz/p/{slug}`
- ✅ Fake data: Foydalanuvchilar, Mahsulotlar, Postlar, Joylashuvlar, Buyurtmalar
- ✅ Balans tizimi (so'mda)
- ✅ Tarif sotib olish
- ✅ Parolni tiklash
- ✅ API docs sahifasi
- ✅ DaisyUI + Tailwind CSS dark theme
# dummyuz
