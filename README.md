# 🛍️ Luxe Scent — Full E-Commerce Website (React + Supabase)

Luxe Scent هو مشروع متجر إلكتروني كامل مبني باستخدام **React + Vite** مع **Supabase** لإدارة المستخدمين، المنتجات، الطلبات، وتخزين الصور.
الموقع يحتوي على واجهة مستخدم للمشتري + لوحة تحكم Admin كاملة لإدارة كل شيء.

---

## 🚀 المميزات الأساسية

### 👤 **User Features**
- تسجيل دخول / إنشاء حساب (Authentication)
- صفحة Profile + تعديل البيانات + رفع صورة Avatar
- عرض المنتجات حسب Collection / Category
- صفحة Details لكل منتج
- إضافة المنتجات إلى Cart
- Favorites (Wishlist)
- Checkout + إدخال بيانات الشحن
- إنشاء Order بنجاح
- متابعة حالة الطلب بعد تغييره من الأدمن

---

### 🛠️ **Admin Dashboard Features**
- Dashboard Home مع إحصائيات (Users – Orders – Products)
- عرض كل المنتجات
- إضافة منتج + رفع الصورة على Supabase Storage
- حذف المنتجات
- عرض كل الطلبات
- تعديل حالة الطلب (pending / paid / shipped / completed / cancelled)
- حذف الطلبات
- قائمة المستخدمين

---

## 🧰 **التقنيات المستخدمة**

### Frontend
- React.js
- Vite
- React Router
- Context API (Auth – Cart – Favorites)
- Framer Motion
- TailwindCSS
- Icons React-Icons

### Backend (Supabase)
- Authentication
- Database (PostgreSQL)
- Storage (رفع الصور)
- Row Level Security (RLS)
- Policies لحماية البيانات

---

## 📂 **تنظيم الملفات (Project Structure)**

---

## 🗄️ **Supabase Tables**

### 🧑 user_profiles
| Column     | Type    | Notes               |
|------------|---------|---------------------|
| id         | uuid PK | نفس الـ auth user ID |
| name       | text    |                     |
| email      | text    |                     |
| avatar     | text    | URL الصورة           |
| role       | text    | "user" أو "admin"    |

### 📦 products
| Column     | Type |
|------------|------|
| id         | int  |
| title      | text |
| category   | text |
| collection | text |
| price      | float|
| image      | text |
| description| text |

### 🧾 orders
| Column     | Type |
|------------|-------|
| id         | int PK |
| user_id    | uuid   |
| name       | text   |
| email      | text   |
| phone      | text   |
| address    | text   |
| city       | text   |
| items      | json   |
| total      | float  |
| status     | text   |
| created_at | timestamp |

---

## 🔐 **Protected Routes**

### User only:


---

## 🎯 **أفكار مستقبلية (لو عايز توسّع المشروع)**
- صفحة Edit Product
- Search + Filters
- Email Notifications
- Payment Gateway حقيقي (Stripe)
- Multi-Admin Permissions

---

## ✨ **المبرمج**
Developed by: **Mohammed Sheraif**

مشروع قوي جدًا جاهز للعرض في البورتفوليو أو التقديم لشغل.