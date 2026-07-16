# دليل إعداد Supabase 📚

## الخطوة 1: إنشاء حساب ومشروع على Supabase

1. اذهب إلى [supabase.com](https://supabase.com/)
2. اضغط على "Start your project"
3. سجل الدخول باستخدام GitHub
4. اضغط على "New Project"
5. اختر Organization (أو أنشئ واحد جديد)
6. اسم المشروع: `yellow-phone`
7. أنشئ كلمة مرور قوية واحفظها جيداً!
8. منطقة: اختر أقرب لك (مثل `East US (N. Virginia)`)
9. اضغط على "Create new project" (ستستغرق دقيقتين)

---

## الخطوة 2: إنشاء الجداول (الطريقة السهلة!)

### الطريقة 1: استخدم ملف SQL الجاهز (المفضلة!) 🎯
1. بعد انتهاء إنشاء المشروع → من الشريط الجانبي الأيسر → **SQL Editor**
2. اضغط على "New query"
3. افتح ملف `supabase_setup.sql` من مجلد المشروع على جهازك
4. نسخ كله → لصق في المحرر في Supabase
5. اضغط على "Run" (الأيقون ▶️)
6. انتهى! جميع الجداول مع البيانات الافتراضية جاهزة! 🎉

### الطريقة 2: إنشاء الجداول يدوياً (إن كنت تريد):

#### الجدول 1: `contact_info`
- Name: `contact_info`
- Columns:
  - `id`: int8 (Primary Key, Auto-increment)
  - `phone`: text
  - `address`: text
  - `email`: text
- → اضغط على "Save"
- بعد الحفظ → اضغط على "Insert row" وأدخل:
  - phone: `"716-322-5555"`
  - address: `"2756 Bailey Ave, Buffalo, New York"`
  - email: `"info@yellowphone.com"`

#### الجدول 2: `announcement_bar`
- Name: `announcement_bar`
- Columns:
  - `id`: int8 (Primary Key, Auto-increment)
  - `text`: text
  - `active`: boolean
- → Save
- Insert row:
  - text: `"🎉 Special Offer: 20% Off All Repairs This Week! 🎉"`
  - active: true

#### الجدول 3: `carousel_images`
- Name: `carousel_images`
- Columns:
  - `id`: text (Primary Key)
  - `src`: text
  - `alt`: text
- → Save
- Insert row:
  - id: `"img1"`
  - src: `"/images/hero1.svg"`
  - alt: `"Phone Repair Service"`
- Insert another row:
  - id: `"img2"`
  - src: `"/images/hero2.svg"`
  - alt: `"Activations & Accessories"`

#### الجدول 4: `promotions`
- Name: `promotions`
- Columns:
  - `id`: text (Primary Key)
  - `text`: text
  - `active`: boolean
- → Save
- Insert row:
  - id: `"promo1"`
  - text: `"20% Off All Phone Repairs"`
  - active: true
- Insert another row:
  - id: `"promo2"`
  - text: `"Free Screen Protector with Any Repair"`
  - active: true
- Insert another row:
  - id: `"promo3"`
  - text: `"Same Day Service Available"`
  - active: true

---

## الخطوة 3: الحصول على مفاتيح API

1. من الشريط الجانبي الأيسر → **Project Settings** (أيقون ⚙️)
2. من القائمة → **API**
3. انسخ هذه الأشياء:
   - `Project URL` (مثل: `https://xxxxx.supabase.co`)
   - `service_role` key (تحت "Project API keys")

---

## الخطوة 4: إضافة المتغيرات إلى Vercel

1. في Vercel Dashboard → اضغط على مشروعك
2. Settings → Environment Variables
3. أضف هذين المتغيرين:

### المتغير الأول
- Name: `NEXT_PUBLIC_SUPABASE_URL`
- Value: (الـ Project URL الذي نسخته من Supabase)
- Check all boxes (Production, Preview, Development)
- → Save

### المتغير الثاني
- Name: `SUPABASE_SERVICE_KEY`
- Value: (الـ service_role key الذي نسخته)
- Check all boxes
- → Save

---

## الخطوة 5: رفع التعديلات إلى GitHub

```bash
git add .
git commit -m "Add Supabase support"
git push
```

Vercel سيقوم بإعادة نشر تلقائياً! 🚀

---

## الآن كل شيء يعمل! ✅
- يمكنك تعديل البيانات من صفحة الأدمين
- التعديلات تحفظ على Supabase إلى الأبد
- لا تحذف أبداً بعد الآن!
