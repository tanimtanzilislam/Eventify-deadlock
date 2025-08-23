# Eventify (Laravel + MySQL + React)

এই জিপ ফাইলে সম্পূর্ণ সেটআপের জন্য ব্যাকএন্ড (Laravel) ও ফ্রন্টএন্ড (React) স্কেলেটন কোড রয়েছে।
হ্যাকাথনের জন্য দ্রুত চালু করার উপযোগী।

## দ্রুত শুরু

### 1) MySQL
- একটি ডাটাবেইজ বানান: `eventify_db`
- User/Password `.env.example` অনুযায়ী দিন

### 2) Backend (Laravel)
```bash
cd backend-laravel
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan storage:link
php artisan serve --port=8000
```

### 3) Frontend (React + Vite)
```bash
cd ../frontend-react
npm i
npm run dev
```
Frontend: http://127.0.0.1:5173 • Backend API: http://127.0.0.1:8000/api

## বৈশিষ্ট্য (MVP)
- রোল বেসড অথ (Student/Admin) — Laravel Sanctum
- Admin: ইভেন্ট Create/Edit/Delete + Attendee list + Stats
- Student: ইভেন্ট Browse, Register/Unregister, Dashboard
- চ্যাটবট (রুল-বেসড)
- PDF সার্টিফিকেট ডাউনলোড
- স্কেজিউল কোলিশন চেক (room_key + date + time)
- ইমেজ আপলোড (poster)

## অ্যাডভান্সড ভাবনা (ইচ্ছাকৃত)
- Recommender: জনপ্রিয় ক্যাটেগরি / ইউজার হিস্ট্রির উপর ভিত্তি করে সাজেশন দিতে `popular` API ব্যবহার করে ফ্রন্টএন্ডে "Suggested for you" সেকশন দেখাতে পারেন।
- Pagination/Sorting: `/api/events` ইতোমধ্যেই পেজিনেট রিটার্ন করে — ফ্রন্টএন্ডে UI যোগ করুন।
- Dark mode: Tailwind দিয়ে সহজে টগল করা যাবে।

সাফল্য কামনা করি! 🎉
