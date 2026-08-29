import { useNavigate } from "react-router-dom";

function EmployerJobs() {
  const navigate = useNavigate();

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f8f8ff] font-sans text-[#263447]"
    >
      <div className="flex min-h-screen">

        {/* =====================================================
            القائمة الجانبية - اليمين
        ====================================================== */}
        <aside className="hidden w-[240px] shrink-0 border-l border-[#e5e7ef] bg-[#fafaff] md:flex md:flex-col">

          {/* معلومات الشركة */}
          <div className="px-5 pt-5">

            <div className="mx-auto flex h-[58px] w-[58px] items-center justify-center rounded-full border border-[#e8ebf1] bg-white shadow-sm">
              <svg
                className="h-7 w-7 text-[#d0d5de]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="12" cy="8" r="3" />
                <path d="M5 20c.7-3.2 3-5 7-5s6.3 1.8 7 5" />
              </svg>
            </div>

            <h2 className="mt-3 text-center text-[14px] font-bold text-[#1765b5]">
              شركة التقنية الحديثة
            </h2>

            <p className="mt-1 text-center text-[9px] text-[#697586]">
              مسؤول التوظيف
            </p>

          </div>

          {/* =================================================
              روابط القائمة
          ================================================== */}
          <nav className="mt-8 space-y-1 px-3">

            {/* لوحة التحكم */}
            <button
              type="button"
              onClick={() => navigate("/employer-dashboard")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-4 text-[11px] text-[#4f5968] transition hover:bg-[#eef4ff]"
            >
              <span>لوحة التحكم</span>

              <svg
                className="h-[17px] w-[17px]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </button>

            {/* وظائف - Active */}
            <button
              type="button"
              onClick={() => navigate("/employer-jobs")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] bg-[#b9d3f5] px-4 text-[11px] font-bold text-[#1765b5] shadow-sm"
            >
              <span>وظائف</span>

              <svg
                className="h-[17px] w-[17px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </button>

            {/* المتقدمين */}
            <button
              type="button"
              onClick={() => navigate("/applicants")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-4 text-[11px] text-[#4f5968] transition hover:bg-[#eef4ff]"
            >
              <span className="flex items-center gap-2">
                المتقدمين

                <span className="rounded-full bg-[#dbeaff] px-2 py-[2px] text-[7px] font-semibold text-[#1765b5]">
                  12 جديد
                </span>
              </span>

              <svg
                className="h-[17px] w-[17px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="9" cy="8" r="3" />
                <path d="M3.5 20c.5-3.2 2.5-5 5.5-5s5 1.8 5.5 5" />
                <circle cx="17" cy="9" r="2.3" />
                <path d="M15 15c2.5.2 4.2 1.8 4.6 4" />
              </svg>
            </button>

            {/* الرسائل */}
            <button
              type="button"
              onClick={() => navigate("/employer-messages")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-4 text-[11px] text-[#4f5968] transition hover:bg-[#eef4ff]"
            >
              <span>الرسائل</span>

              <svg
                className="h-[17px] w-[17px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </button>

            {/* الملف الشخصي */}
            <button
              type="button"
              onClick={() => navigate("/employer-profile")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-4 text-[11px] text-[#4f5968] transition hover:bg-[#eef4ff]"
            >
              <span>الملف الشخصي</span>

              <svg
                className="h-[17px] w-[17px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="8" r="3" />
                <path d="M5 20c.7-3.2 3-5 7-5s6.3 1.8 7 5" />
              </svg>
            </button>

            {/* الإعدادات */}
            <button
              type="button"
              onClick={() => navigate("/employer-settings")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-4 text-[11px] text-[#4f5968] transition hover:bg-[#eef4ff]"
            >
              <span>الإعدادات</span>

              <svg
                className="h-[17px] w-[17px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="12" r="3" />

                <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V20h-2.6v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H5v-2.6h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1L8 6.6l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5V5h2.6v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.1v2.6h-.1a1.7 1.7 0 0 0-1.5 1.4Z" />
              </svg>
            </button>

          </nav>

          {/* الجزء السفلي */}
          <div className="mt-auto px-3 pb-4">

            <button
              type="button"
              onClick={() => navigate("/post-job")}
              className="flex h-[40px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#0768bd] text-[10px] font-semibold text-white shadow-sm transition hover:bg-[#075ba4]"
            >
              <span className="flex h-[17px] w-[17px] items-center justify-center rounded-full bg-white text-[13px] font-bold text-[#0768bd]">
                +
              </span>

              إضافة وظيفة جديدة
            </button>

            <button
              type="button"
              onClick={() => navigate("/signin")}
              className="mt-4 flex w-full items-center justify-center gap-2 text-[10px] text-[#a06464] transition hover:text-[#8b3e3e]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M10 17 15 12 10 7" />
                <path d="M15 12H3" />
                <path d="M21 19V5a2 2 0 0 0-2-2h-6" />
              </svg>

              تسجيل الخروج
            </button>

          </div>

        </aside>

        {/* =====================================================
            المنطقة الرئيسية
        ====================================================== */}
        <main className="min-w-0 flex-1">

          {/* الشريط العلوي */}
          <header className="flex h-[62px] items-center justify-between border-b border-[#e8eaf1] bg-[#fbfbff] px-5">

            <div className="flex items-center gap-4">

              <div className="flex items-center gap-2 text-[9px] text-[#4e5968]">
                <span>شركة التقنية الحديثة</span>

                <svg
                  className="h-3 w-3"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="m7 10 5 5 5-5" />
                </svg>
              </div>

              <div className="h-[30px] w-[30px] overflow-hidden rounded-full border border-white bg-[#dbe6f5]">
                <svg
                  className="h-full w-full p-1 text-[#7e91a8]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="12" cy="8" r="3" />
                  <path d="M5 20c.7-3.2 3-5 7-5s6.3 1.8 7 5" />
                </svg>
              </div>

              {/* الرسائل */}
              <button
                type="button"
                onClick={() => navigate("/employer-messages")}
                className="text-[#5d6877]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </button>

              {/* التنبيهات */}
              <button
                type="button"
                className="relative text-[#5d6877]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                  <path d="M10 21h4" />
                </svg>

                <span className="absolute -right-1 -top-1 h-[5px] w-[5px] rounded-full bg-[#d35a5a]" />
              </button>

            </div>

            {/* البحث */}
            <div className="hidden h-[36px] w-[310px] items-center rounded-[5px] border border-[#e5e8f0] bg-white px-3 md:flex">

              <input
                type="text"
                placeholder="البحث عن متقدمين، وظائف..."
                className="w-full bg-transparent text-right text-[9px] text-[#53606f] outline-none placeholder:text-[#a1a8b3]"
              />

              <svg
                className="h-4 w-4 shrink-0 text-[#7f8a98]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>

            </div>

          </header>

          {/* =================================================
              محتوى صفحة الوظائف
          ================================================== */}
          <div className="px-5 py-6 lg:px-7">

            {/* العنوان + الزر */}
            <div className="flex items-start justify-between">

              <div>
                <h1 className="text-[23px] font-bold text-[#202b39]">
                  وظائف
                </h1>

                <p className="mt-2 text-[10px] text-[#858e9b]">
                  إدارة وتتبع الوظائف المنشورة
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate("/post-job")}
                className="flex h-[34px] items-center justify-center gap-2 rounded-[5px] bg-[#0768bd] px-4 text-[9px] font-semibold text-white shadow-sm transition hover:bg-[#075ba4]"
              >
                <span className="text-[15px] leading-none">
                  +
                </span>

                نشر وظيفة جديدة
              </button>

            </div>

            {/* =================================================
                شريط الفلاتر
            ================================================== */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-[#edf0f5] bg-white px-4 py-3 shadow-[0_3px_12px_rgba(35,55,80,0.04)]">

              <div className="flex flex-wrap items-center gap-5 text-[8px]">

                <button
                  type="button"
                  className="font-semibold text-[#1765b5]"
                >
                  الكل (12)
                </button>

                <button
                  type="button"
                  className="text-[#707b89]"
                >
                  نشطة (7)
                </button>

                <button
                  type="button"
                  className="text-[#707b89]"
                >
                  مسودة (2)
                </button>

                <button
                  type="button"
                  className="text-[#707b89]"
                >
                  مغلقة (5)
                </button>

              </div>

              <button
                type="button"
                className="flex h-[28px] items-center gap-2 rounded-[5px] border border-[#e1e6ee] bg-white px-3 text-[8px] text-[#596575]"
              >
                الأحدث أولاً

                <svg
                  className="h-3 w-3"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="m7 10 5 5 5-5" />
                </svg>
              </button>

            </div>

            {/* =================================================
                الوظيفة الأولى
            ================================================== */}
            <section className="mt-4 overflow-hidden rounded-[8px] border border-[#edf0f5] bg-white shadow-[0_3px_12px_rgba(35,55,80,0.04)]">

              <div className="flex flex-col gap-5 p-4 md:flex-row md:items-center md:justify-between">

                {/* معلومات الوظيفة */}
                <div className="min-w-0 flex-1">

                  <div className="flex items-center gap-3">

                    <h2 className="text-[12px] font-bold text-[#283442]">
                      Senior React Developer
                    </h2>

                    <span className="rounded-full bg-[#d9f4e4] px-2 py-1 text-[7px] font-semibold text-[#328458]">
                      نشطة
                    </span>

                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-3 text-[8px] text-[#737d8b]">

                    <span>
                      الرياض، السعودية
                    </span>

                    <span>
                      العمل عن بعد
                    </span>

                    <span>
                      نشر في 12 مايو 2024
                    </span>

                  </div>

                  <div className="mt-2 flex flex-wrap gap-2">

                    <span className="rounded-[3px] bg-[#f0f4fa] px-2 py-1 text-[6px] text-[#75839a]">
                      React
                    </span>

                    <span className="rounded-[3px] bg-[#f0f4fa] px-2 py-1 text-[6px] text-[#75839a]">
                      Node.js
                    </span>

                    <span className="rounded-[3px] bg-[#f0f4fa] px-2 py-1 text-[6px] text-[#75839a]">
                      JavaScript
                    </span>

                  </div>

                </div>

                {/* المتقدمين */}
                <div className="flex items-center gap-5">

                  <div className="text-center">

                    <p className="text-[19px] font-bold text-[#1765b5]">
                      45
                    </p>

                    <p className="text-[7px] text-[#737d8b]">
                      متقدم
                    </p>

                  </div>

                  <button
                    type="button"
                    onClick={() => navigate("/applicants")}
                    className="rounded-[5px] bg-[#eaf3ff] px-3 py-2 text-[8px] font-semibold text-[#5680aa]"
                  >
                    المتقدمين
                  </button>

                </div>

              </div>

              <div className="flex items-center justify-between border-t border-[#edf0f5] px-4 py-3">

                <div className="flex items-center gap-4 text-[#667384]">

                  <button type="button">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 8v8M8 12h8" />
                    </svg>
                  </button>

                  <button type="button">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <circle cx="9" cy="8" r="3" />
                      <path d="M3.5 20c.5-3.2 2.5-5 5.5-5s5 1.8 5.5 5" />
                    </svg>
                  </button>

                  <button type="button">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="m4 20 4.2-1 10.2-10.2a2 2 0 0 0-2.8-2.8L5.4 16.2 4 20Z" />
                    </svg>
                  </button>

                </div>

                <div className="rounded-[5px] bg-[#fff5df] px-3 py-2 text-[7px] text-[#9b7636]">
                  تم تقديم 45 متقدم حتى الآن
                </div>

              </div>

            </section>

            {/* =================================================
                الوظيفة الثانية
            ================================================== */}
            <section className="mt-3 overflow-hidden rounded-[8px] border border-[#edf0f5] bg-white shadow-[0_3px_12px_rgba(35,55,80,0.04)]">

              <div className="flex flex-col gap-5 p-4 md:flex-row md:items-center md:justify-between">

                <div className="min-w-0 flex-1">

                  <div className="flex items-center gap-3">

                    <h2 className="text-[12px] font-bold text-[#283442]">
                      UI/UX Designer
                    </h2>

                    <span className="rounded-full bg-[#dce8fa] px-2 py-1 text-[7px] font-semibold text-[#587ba8]">
                      مسودة
                    </span>

                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-3 text-[8px] text-[#737d8b]">

                    <span>
                      غزة، فلسطين
                    </span>

                    <span>
                      دوام كامل
                    </span>

                    <span>
                      آخر تحديث منذ أسبوع
                    </span>

                  </div>

                  <div className="mt-2 flex flex-wrap gap-2">

                    <span className="rounded-[3px] bg-[#f0f4fa] px-2 py-1 text-[6px] text-[#75839a]">
                      UI/UX
                    </span>

                    <span className="rounded-[3px] bg-[#f0f4fa] px-2 py-1 text-[6px] text-[#75839a]">
                      Figma
                    </span>

                  </div>

                </div>

                <div className="flex items-center gap-4">

                  <div className="text-center">

                    <p className="text-[19px] font-bold text-[#606b7a]">
                      -
                    </p>

                    <p className="text-[7px] text-[#737d8b]">
                      متقدم
                    </p>

                  </div>

                  <button
                    type="button"
                    onClick={() => navigate("/post-job")}
                    className="rounded-[5px] bg-[#0768bd] px-3 py-2 text-[8px] font-semibold text-white"
                  >
                    استكمال النشر
                  </button>

                </div>

              </div>

              <div className="flex items-center border-t border-[#edf0f5] px-4 py-3">

                <button
                  type="button"
                  className="text-[#596575]"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M6 7h12M9 7V5h6v2M8 7v12h8V7" />
                    <path d="M10 11v5M14 11v5" />
                  </svg>
                </button>

              </div>

            </section>

            {/* =================================================
                الوظيفة الثالثة
            ================================================== */}
            <section className="mt-3 overflow-hidden rounded-[8px] border border-[#edf0f5] bg-white shadow-[0_3px_12px_rgba(35,55,80,0.04)]">

              <div className="flex flex-col gap-5 p-4 md:flex-row md:items-center md:justify-between">

                <div className="min-w-0 flex-1">

                  <div className="flex items-center gap-3">

                    <h2 className="text-[12px] font-bold text-[#283442]">
                      Product Manager
                    </h2>

                    <span className="rounded-full bg-[#eef0f5] px-2 py-1 text-[7px] font-semibold text-[#77818f]">
                      مغلقة
                    </span>

                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-3 text-[8px] text-[#737d8b]">

                    <span>
                      دبي، الإمارات
                    </span>

                    <span>
                      دوام كامل
                    </span>

                    <span>
                      نشر في 01 مايو 2024
                    </span>

                  </div>

                </div>

                <div className="text-center">

                  <p className="text-[19px] font-bold text-[#283442]">
                    128
                  </p>

                  <p className="text-[7px] text-[#737d8b]">
                    متقدم
                  </p>

                </div>

              </div>

              <div className="flex items-center border-t border-[#edf0f5] px-4 py-3">

                <div className="flex items-center gap-4 text-[#667384]">

                  <button type="button">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M12 7v5l3 2" />
                      <circle cx="12" cy="12" r="9" />
                    </svg>
                  </button>

                  <button type="button">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M6 7h12M9 7V5h6v2M8 7v12h8V7" />
                    </svg>
                  </button>

                </div>

              </div>

            </section>

            {/* =================================================
                Pagination
            ================================================== */}
            <div className="mt-7 flex items-center justify-center gap-4">

              <button
                type="button"
                className="flex h-[28px] w-[28px] items-center justify-center rounded-[5px] border border-[#e1e6ee] bg-white text-[#657080]"
              >
                ‹
              </button>

              <button
                type="button"
                className="flex h-[28px] w-[28px] items-center justify-center rounded-[5px] bg-[#0768bd] text-[8px] font-semibold text-white"
              >
                1
              </button>

              <span className="text-[8px] text-[#667384]">
                2
              </span>

              <button
                type="button"
                className="flex h-[28px] w-[28px] items-center justify-center rounded-[5px] border border-[#e1e6ee] bg-white text-[#657080]"
              >
                ›
              </button>

            </div>

          </div>

        </main>

      </div>
    </div>
  );
}

export default EmployerJobs;