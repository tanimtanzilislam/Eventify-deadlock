# Eventify Frontend (React + Vite + Tailwind)

**ইনস্টল ধাপ**

```bash
cd frontend-react
npm i
npm run dev
```

`.env` লাগবে না, `src/services/api.js` ফাইলে API বেস URL `http://127.0.0.1:8000/api` সেট করা আছে।

**মূল পেজসমূহ**
- `/` — হোম (ফিল্টার + ইভেন্ট লিস্ট + চ্যাটবট)
- `/login`, `/register`
- `/student` — ছাত্র ড্যাশবোর্ড (My Events, Unregister, Certificate Download)
- `/admin` — অ্যাডমিন ড্যাশবোর্ড (স্ট্যাটস + CRUD)
- `/admin/create` ও `/admin/edit/:id`
- `/events/:id` — ইভেন্ট ডিটেইল + রেজিস্টার/আনরেজিস্টার

**টেইলউইন্ড**: আগে থেকেই কনফিগ করা আছে।
