# حل مشكلة عدم حفظ التعديلات على Vercel 🛠️

## المشكلة
عندما تحاول تعديل شيء من صفحة الأدمين على Vercel، لا يتم حفظ التعديلات!

## السبب
Vercel يعمل على نظام **Serverless Functions**، وهذا يعني:
- لا يمكن تعديل الملفات بعد الرفع (مثل `data.json`)
- كل طلب يتم تشغيله على خادم مختلف
- البيانات محذوفة بعد انتهاء الطلب

---

## الحل 1: استخدم Supabase (مجاني وسهل!)

### الخطوة 1: إنشاء حساب على Supabase
1. اذهب إلى [supabase.com](https://supabase.com/)
2. اضغط على "Start your project"
3. سجل الدخول باستخدام GitHub
4. اضغط على "New Project"
5. اختر Organization (أو أنشئ واحد جديد)
6. اسم المشروع: مثلاً `yellow-phone`
7. كلمة مرور قوية (احفظها!)
8. منطقة: اختر أقرب لك (مثل `East US (N. Virginia)`)
9. اضغط على "Create new project" (ستستغرق دقيقتين)

---

### الخطوة 2: الحصول على معلومات الاتصال
1. بعد انتهاء الإنشاء، اذهب إلى **Project Settings** (الآيقون ⚙️ في الشريط الجانبي)
2. من القائمة اختر **API**
3. انسخ:
   - `Project URL` (مثل: `https://xxxxx.supabase.co`)
   - `service_role` key (تحت Project API keys)

---

### الخطوة 3: إعداد الجداول في Supabase
1. من الشريط الجانبي → **Table Editor**
2. اضغط على "New table"
3. أنشئ الجداول التالية:

#### جدول `contact_info`
- id: int8 (Primary Key, Auto-increment)
- phone: text
- address: text
- email: text
- → اضغط على "Save"
- بعد الحفظ، اضغط على "Insert row" وأدخل البيانات الافتراضية:
  - phone: "716-322-5555"
  - address: "2756 Bailey Ave, Buffalo, New York"
  - email: "info@yellowphone.com"

#### جدول `announcement_bar`
- id: int8 (Primary Key, Auto-increment)
- text: text
- active: boolean
- → Save
- Insert row:
  - text: "🎉 Special Offer: 20% Off All Repairs This Week! 🎉"
  - active: true

#### جدول `carousel_images`
- id: text (Primary Key)
- src: text
- alt: text
- → Save
- Insert row:
  - id: "img1"
  - src: "/images/hero1.svg"
  - alt: "Phone Repair Service"
- Insert another row:
  - id: "img2"
  - src: "/images/hero2.svg"
  - alt: "Activations & Accessories"

#### جدول `promotions`
- id: text (Primary Key)
- text: text
- active: boolean
- → Save
- Insert rows للعروض الثلاثة:
  1. id: "promo1", text: "20% Off All Phone Repairs", active: true
  2. id: "promo2", text: "Free Screen Protector with Any Repair", active: true
  3. id: "promo3", text: "Same Day Service Available", active: true

---

### الخطوة 4: إضافة مكتبة Supabase للمشروع
```bash
npm install @supabase/supabase-js
```

### الخطوة 5: إنشاء ملف Supabase
أنشئ ملف `lib/supabase.ts`:
```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);
```

### الخطوة 6: تحديث ملف `lib/db.ts`
استبدال المحتوى بالكود الذي يستخدم Supabase...

### الخطوة 7: إضافة متغيرات البيئة إلى Vercel
1. في Vercel Dashboard → اضغط على مشروعك
2. Settings → Environment Variables
3. أضف المتغيرات التالية:
   - `NEXT_PUBLIC_SUPABASE_URL`: (الرابط من Supabase)
   - `SUPABASE_SERVICE_KEY`: (الـ service_role key)

### الخطوة 8: رفع التعديلات إلى GitHub
```bash
git add .
git commit -m "Switch to Supabase for database"
git push
```

---

## الحل 2: تعديل الملف محلياً ثم رفع مجدداً (حل مؤقت)
إذا كنت لا تريد استخدام Supabase بعد:
1. عدل ملف `data.json` محلياً
2. رفع التعديلات إلى GitHub
3. Vercel سيقوم بإعادة نشر تلقائياً

---

## الحل 3: استخدم Vercel Postgres
1. في Vercel Dashboard → Project → Storage
2. Create Database → Postgres
3. اتبع التعليمات
