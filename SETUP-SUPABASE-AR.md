# ربط إمبراطورية الظل بـ Supabase

## 1) إعداد قاعدة البيانات
بعد تشغيل SQL الأول بنجاح، افتح Supabase > SQL Editor > New query، والصق محتوى `supabase/02_auth_and_online_chat.sql` ثم Run.

## 2) إعداد مفاتيح المشروع
من Supabase افتح Project Settings > API (أو Connect)، وانسخ Project URL و Publishable key.
انسخ `.env.example` إلى `.env.local` في جذر المشروع، ثم املأ:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

لا تضع Secret أو service_role key في تطبيق المتصفح.

## 3) تثبيت الحزم وتشغيل اللعبة
```bash
npm install
npm run dev
```

ستظهر شاشة تسجيل/إنشاء حساب. يجب تأكيد البريد إذا كان Email confirmation مفعّلًا في إعدادات Supabase.

## ملاحظات مهمة
- هذه المرحلة تضيف تسجيل الدخول وإنشاء الحساب وربط هوية اللاعب.
- تم تجهيز أعمدة وسياسات القنوات العامة للمحادثة، لكن واجهة الدردشة لم تُحوّل بعد إلى رسائل Realtime.
- لم ننقل حالة اللعبة/الأموال/المخزون إلى قاعدة البيانات بعد؛ ما زالت محفوظة محليًا في هذه المرحلة.
- شات العصابة لا يُفعّل قبل إضافة تحقق عضوية العصابة من الخادم/سياسات RLS.
