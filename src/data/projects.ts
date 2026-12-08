import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: "pixelista",
    title: "Pixelista",
    description:
      "وب‌سایت گروهی معرفی اعضای تیم، رزومه‌ها، پروژه‌ها و مقالات تخصصی",
    problem:
      "نیاز به بستری یکپارچه برای معرفی مهارت‌ها و نمونه‌کارهای اعضای تیم",
    solution:
      "توسعه یک وب‌سایت واکنش‌گرا با معماری کامپوننت‌محور، مسیریابی پویا و قابلیت جستجو و فیلتر پروژه‌ها",
    tools: [
      "React",
      "TypeScript",
      "Vite",
      "React Router",
      "CSS",
      "Git",
      "Vitest",
    ],
    tags: ["Frontend", "React", "Teamwork", "Portfolio", "Testing"],
    lessonsLearned:
      "توسعه گروهی، مدیریت شاخه‌های Git، طراحی کامپوننت‌های قابل استفاده مجدد، مدیریت وضعیت در URL و آزمون نرم‌افزار",
    members: ["fateme", "elena", "kimia", "vania"],
    image: "/svg/logo.svg",
    github: "https://github.com/fatemeafd/Pixelista",
  },
  {
    id: "clean-market",
    title: "فروشگاه اینترنتی تمیز مارکت (Clean Code)",
    description:
      "فروشگاه آنلاین مواد غذایی با تمرکز بر کد تمیز، معماری خوانا و تجربه خرید روان",
    problem:
      "نیاز به ساخت یک فروشگاه اینترنتی سوپرمارکت که هم رابط کاربری ساده داشته باشد و هم با اصول Clean Code قابل نگهداری و توسعه بماند",
    solution:
      "پیاده‌سازی فروشگاه با React و TypeScript، مسیریابی با TanStack Router، مدیریت سبد خرید با Context و useReducer، مدیریت تم و جستجو با Zustand، کانتینرسازی چندمرحله‌ای با Docker و nginx، و استقرار خودکار روی Vercel از طریق GitHub Actions",
    tools: [
      "React",
      "TypeScript",
      "TanStack Router",
      "Zustand",
      "Vite",
      "Docker",
      "Vercel",
      "GitHub Actions",
    ],
    tags: ["Frontend", "React", "E-commerce", "CI/CD", "Docker"],
    lessonsLearned:
      "نام‌گذاری معنادار، جداسازی مسئولیت‌ها، مدیریت وضعیت سبد خرید، کانتینرسازی build استاتیک و راه‌اندازی پایپ‌لاین CI/CD برای استقرار تکرارپذیر",
    members: ["fateme"],
    image: "/projects/fateme/clean-market-logo.svg",
    github: "https://github.com/fatemeafd/clean-code-shop",
    liveUrl: "https://clean-code-shop-elm1cvece-fafa-5955.vercel.app/",
  },
  {
    id: "digikala-website",
    title: "بازطراحی وب‌سایت دیجی‌کالا",
    description:
      "بازسازی فرانت‌اند صفحه اصلی دیجی‌کالا به‌عنوان پروژه پایانی Web 1 با HTML و CSS",
    problem:
      "نیاز به تمرین HTML معنایی، چیدمان CSS، طراحی واکنش‌گرا و ساخت لندینگ چندبخشی بر اساس یک وب‌سایت واقعی",
    solution:
      "پیاده‌سازی صفحه اصلی RTL با سکشن‌هایی مثل هدر، استوری، اسلایدر، شگفت‌انگیز، دسته‌بندی‌ها، کاروسل محصولات، مجله و فوتر، به‌همراه صفحه ورود جداگانه و کاروسل‌های Swiper",
    tools: ["HTML", "CSS", "JavaScript", "Swiper", "GitHub Pages"],
    tags: ["Frontend", "HTML", "CSS", "E-commerce", "RTL"],
    lessonsLearned:
      "ساختاردهی صفحه بزرگ با HTML معنایی، سازمان‌دهی CSS ماژولار با @import، Flexbox و positioning، چیدمان RTL برای محتوای فارسی و یکپارچه‌سازی کتابخانه اسلایدر",
    members: ["fateme"],
    image: "/projects/fateme/digikala-logo.svg",
    github: "https://github.com/fatemeafd/Digikala-website",
    liveUrl: "https://fatemeafd.github.io/Digikala-website/",
  },
  {
    id: "responsive-site",
    title: "سایت واکنش‌گرا (Responsive Site)",
    description:
      "وب‌سایت چندصفحه‌ای بازاریابی آژانس دیجیتال الهام‌گرفته از Finsweet؛ پروژه پایانی Web Design 2",
    problem:
      "نیاز به تمرین طراحی اولیه موبایل‌، چیدمان مدرن و استایل کامپوننت ‌محور با Tailwind CSS در یک سایت چندصفحه‌ای",
    solution:
      "ساخت صفحات Home، About، Features، Pricing، FAQ، Blog، Contact و Privacy با Tailwind CSS v4، کامپوننت‌های Flowbite، اسلایدر Swiper، بیلد با Vite و استقرار خودکار روی GitHub Pages",
    tools: [
      "HTML",
      "Tailwind CSS",
      "Vite",
      "Flowbite",
      "Swiper",
      "GitHub Actions",
      "GitHub Pages",
    ],
    tags: ["Frontend", "HTML", "Tailwind", "Responsive", "CI/CD"],
    lessonsLearned:
      "چیدمان واکنش‌گرا با utility classهای Tailwind، طراحی موبایل‌اول و breakpointها، ساختار چندصفحه‌ای با Vite، ناوبری و فوتر قابل استفاده مجدد، کامپوننت‌های تعاملی و استقرار استاتیک با مرحله build",
    members: ["fateme"],
    image: "/projects/fateme/finwest-logo.svg",
    github: "https://github.com/fatemeafd/responsive-site",
    liveUrl: "https://fatemeafd.github.io/responsive-site/",
  },
  {
    id: "Dastresi-website-JS-project",
    title: "فروشگاه اینترنتی دسترسی (JS Project)",
    description:
      "صفحه اصلی فروشگاه RTL فارسی الهام‌گرفته از Dastrasi؛ پروژه پایانی Web Design 3 با تمرکز بر JavaScript",
    problem:
      "نیاز به تمرین رابط کاربری پویا، ناوبری داده‌محور و اسلایدرهای تعاملی با Vanilla JavaScript",
    solution:
      "پیاده‌سازی هوم‌پیج فروشگاهی با منوی چندسطحی از JSON، اسلایدرهای Swiper، تایمر پیشنهاد روزانه، Tailwind CSS v4، بیلد با Vite و استقرار خودکار روی GitHub Pages",
    tools: [
      "HTML",
      "JavaScript",
      "Tailwind CSS",
      "Vite",
      "Swiper",
      "JSON",
      "GitHub Actions",
      "GitHub Pages",
    ],
    tags: ["Frontend", "JavaScript", "E-commerce", "RTL", "Tailwind"],
    lessonsLearned:
      "UI تعاملی با Vanilla JS و ES modules، رندر HTML پویا از JSON، یکپارچه‌سازی Swiper با RTL، سازمان‌دهی پروژه با Vite، ترکیب Tailwind با کلاس‌های سفارشی و مدیریت رویدادهای DOM",
    members: ["fateme"],
    image: "/projects/fateme/dastresi-logo.png",
    github: "https://github.com/fatemeafd/Dastresi-website-JS-project/",
    liveUrl: "https://fatemeafd.github.io/Dastresi-website-JS-project/",
  },
  {
    id: "tracer-bullet",
    title: "فروشگاه اینترنتی پرتقال (Tracer Bullet)",
    description:
      "فروشگاه اینترنتی سوپرمارکت با قابلیت مشاهده محصولات و مدیریت سبد خرید",
    problem:
      "نیاز به طراحی یک فروشگاه اینترنتی با رابط کاربری مناسب و مدیریت وضعیت خرید",
    solution:
      "پیاده‌سازی فروشگاه با React، مسیریابی، مدیریت وضعیت سبد خرید، اتصال به API و استقرار با Docker و Vercel",
    tools: [
      "React",
      "TypeScript",
      "TanStack Router",
      "Zustand",
      "Vite",
      "Docker",
      "Vercel",
      "GitHub Actions",
    ],
    tags: ["Frontend", "React", "E-commerce", "CI/CD", "Docker"],
    lessonsLearned:
      "مدیریت وضعیت، مسیریابی پیشرفته، ارتباط با API، توسعه مرحله‌ای، کانتینرسازی و استقرار خودکار",
    members: ["elena"],
    image: "/projects/elena/orange-logo.svg",
    github: "https://github.com/elenamomeni-art/tracer-bullet-shop",
    liveUrl: "https://tracer-bullet-shop.vercel.app/",
  },
  {
    id: "Freshio",
    title: "فروشگاه اینترنتی Freshio",
    description:
      "فروشگاه اینترنتی سوپرمارکت با رابط واکنش‌گرا، دسته‌بندی محصولات و سبد خرید برای افزودن، حذف و تغییر تعداد",
    problem:
      "نیاز به طراحی واکنش‌گرا برای نمایش صحیح فروشگاه در موبایل، تبلت و دسکتاپ. دشواری دسترسی سریع به محصولات به دلیل تنوع کالاها و دسته‌بندی‌های مختلف. نیاز به سبد خرید کاربردی برای افزودن، حذف و مدیریت تعداد محصولات. نیاز به نمایش منظم اطلاعات محصولات شامل تصویر، نام و قیمت.",
    solution:
      "طراحی رابط کاربری واکنش‌گرا و سازگار با اندازه‌های مختلف صفحه‌نمایش. دسته‌بندی محصولات برای دسترسی آسان‌تر کاربران. پیاده‌سازی سبد خرید تعاملی برای افزودن، حذف و تغییر تعداد محصولات. طراحی کارت‌های اختصاصی محصولات و ایجاد رابط کاربری ساده و کاربرپسند برای بهبود تجربه خرید اینترنتی.",
    tools: [
      "React",
      "TypeScript",
      "JavaScript",
      "Vite",
      "Docker",
      "Zustand",
      "Vercel",
      "GitHub Actions",
    ],
    tags: [
      "Frontend",
      "E-commerce",
      "React",
      "JavaScript",
      "Vite",
      "TypeScript",
      "Docker",
      "Zustand",
      "Vercel",
      "GitHub Actions",
    ],
    lessonsLearned:
      "یادگیری طراحی واکنش‌گرا برای موبایل، تبلت و دسکتاپ. ساخت کامپوننت‌های قابل استفاده مجدد در React و نمایش پویای محصولات با map. مدیریت وضعیت با useState، انتقال داده با Props و مدیریت تعاملات کاربر.",
    members: ["kimia"],
    image: "/projects/kimia/Freshio.svg",
    github: "https://github.com/kimiarakei906-gif/message-broker-shop",
    liveUrl: "https://message-broker-opal.vercel.app",
  },
  {
    id: "least-surprise",
    title: "فروشگاه اینترنتی کمترین شگفتی",
    description:
      "فروشگاه اینترنتی مواد غذایی با رابط کاربری فارسی و راست‌چین، با تمرکز بر تجربه خرید ساده و روان",
    problem:
      "نیاز به طراحی یک فروشگاه اینترنتی کاربردی که کاربران بتوانند محصولات را مشاهده کنند و سبد خرید خود را مدیریت کنند",
    solution:
      "توسعه فروشگاه با React و TypeScript، پیاده‌سازی صفحات و مسیرهای مختلف، مدیریت وضعیت سبد خرید و طراحی رابط کاربری واکنش‌گرا",
    tools: [
      "React",
      "TypeScript",
      "Vite",
      "TanStack Router",
      "Zustand",
      "CSS",
      "Git",
      "Vercel",
    ],
    tags: ["Frontend", "React", "E-commerce", "CI/CD", "Docker", "Vercel"],
    lessonsLearned:
      "تمرین توسعه کامپوننت‌محور، مدیریت وضعیت، مسیریابی، سازمان‌دهی کد و استقرار پروژه",
    members: ["vania"],
    image: "/projects/vania/least-surprise-logo.svg",
    github: "https://github.com/vania-gh/least-surprise",
    liveUrl: "https://least-surprise-shop.vercel.app/",
  },
];
