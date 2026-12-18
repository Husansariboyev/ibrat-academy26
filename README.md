# Ibrat Sirdaryo — Netlify

## Papka tuzilishi (GitHub repo ildizida shunday turishi shart)
```
netlify.toml
package.json
public/index.html           ← sayt
netlify/functions/api.mjs   ← backend (API)
netlify/lib/core.mjs
```
Zipni oching va **ichidagi fayllarni** (papkaning o'zini emas) GitHub reposiga yuklang.

## ADMIN uchun login va parol (MAJBURIY)
Admin login/parol kodda yozilmagan, Netlify'da siz o'zingiz belgilaysiz:
1. Netlify → saytingiz → **Site configuration → Environment variables → Add a variable**
2. `ADMIN_USER` = istalgan login (masalan: husan)
3. `ADMIN_PASS` = kuchli parol
4. **Deploys → Trigger deploy → Deploy site** (o'zgaruvchilar qayta joylagandan keyin kuchga kiradi)

Admin panelga kirish: ro'yxatdan o'tish oynasidagi "Admin kirish" tugmasi yoki `sayt-manzili/#admin`.
Admin o'quvchining ismi, telefoni, foizi va XP sini o'zgartira oladi yoki o'quvchini o'chiradi.

## AI bo'limi (yordamchi-ustoz, insho tekshiruvchi, test generator)
Sayt pastki menyusida **AI** tugmasi bor. U uchun Netlify'ga yana bitta o'zgaruvchi kerak:
1. https://console.anthropic.com saytida hisob oching va **API key** yarating (hisobga kam miqdorda pul tushirish kerak).
2. Netlify → **Site configuration → Environment variables** → `ANTHROPIC_API_KEY` = kalitingiz (**Contains secret values** belgilansin).
3. **Deploys → Trigger deploy → Deploy site**.

Ixtiyoriy o'zgaruvchilar:
- `AI_DAILY_LIMIT` — bitta o'quvchi uchun kunlik so'rovlar soni (standart: 40). Xarajatni nazorat qilish uchun.
- `AI_MODEL` — model nomi (standart: `claude-haiku-5-5`, arzon va tez).
- `AI_TIMEOUT_MS` — AI javobini kutish vaqti (standart: 9000). Netlify funksiyasi odatda 10 soniyadan keyin to'xtaydi.

Kalit faqat serverda turadi, saytga yuklanmaydi. AI faqat ro'yxatdan o'tgan o'quvchilar uchun ishlaydi. Yordamchi faqat ingliz tili bo'yicha savollarga javob beradi.

## O'quvchilar kirishi
- Ro'yxatdan o'tishda ism, telefon, rasm va **parol** (kamida 4 belgi) kiritiladi.
- Hisobdan chiqqandan keyin ham, boshqa telefondan ham **telefon + parol** bilan kiriladi, natijalar serverdan tiklanadi.
- Parolsiz eski hisoblar: telefon + yangi parol + ism kiritiladi, shu parol hisobga saqlanadi.
- Parolni unutgan o'quvchi uchun admin panelda "Yangi parol" maydoni bor.
- 8 marta xato parol kiritilsa, hisob 5 daqiqaga bloklanadi.

## Tekshirish
- `/api/students` — `[]` yoki o'quvchilar ro'yxati (JSON) chiqishi kerak
- Saytda ro'yxatdan o'ting (ism + telefon + rasm majburiy), keyin `/api/students` da ismingiz turishi kerak
