import { useNavigate } from "react-router-dom";

function Applicants() {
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

            {/* وظائف */}
            <button
              type="button"
              onClick={() => navigate("/employer-jobs")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-4 text-[11px] text-[#4f5968] transition hover:bg-[#eef4ff]"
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

            {/* المتقدمين - Active */}
            <button
              type="button"
              onClick={() => navigate("/applicants")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] bg-[#b9d3f5] px-4 text-[11px] font-bold text-[#1765b5] shadow-sm"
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

                <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V20h-2.6v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H5v-2.6h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1L8 6.6l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.1v2.6h-.1a1.7 1.7 0 0 0-1.5 1.4Z" />
              </svg>
            </button>

          </nav>

          {/* =================================================
              الجزء السفلي
          ================================================== */}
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

          {/* =================================================
              الشريط العلوي
          ================================================== */}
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
              محتوى المتقدمين
          ================================================== */}
          <div className="px-5 py-6 lg:px-7">

            {/* العنوان */}
            <div className="flex items-start justify-between">

              <div>
                <h1 className="text-[23px] font-bold text-[#202b39]">
                  إدارة المتقدمين
                </h1>

                <p className="mt-2 text-[10px] leading-5 text-[#858e9b]">
                  مراجعة وتقييم المرشحين المتقدمين لوظائفك المختلفة،
                  وعرض تفاصيلهم وسيرهم الذاتية ومتابعة حالة الطلبات.
                </p>
              </div>

            </div>

            {/* =================================================
                بطاقات الإحصائيات
            ================================================== */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

              {/* إجمالي المتقدمين */}
              <div className="flex items-center justify-between rounded-[8px] border border-[#edf0f5] bg-white px-4 py-4 shadow-[0_3px_12px_rgba(35,55,80,0.05)]">

                <div>
                  <p className="text-[8px] text-[#7b8490]">
                    إجمالي المتقدمين
                  </p>

                  <p className="mt-1 text-[21px] font-bold text-[#172333]">
                    1,248
                  </p>
                </div>

                <div className="flex h-[36px] w-[36px] items-center justify-center rounded-[6px] bg-[#dbe9ff] text-[#1765b5]">

                  <svg
                    className="h-5 w-5"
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

                </div>

              </div>

              {/* جديد */}
              <div className="flex items-center justify-between rounded-[8px] border border-[#edf0f5] bg-white px-4 py-4 shadow-[0_3px_12px_rgba(35,55,80,0.05)]">

                <div>
                  <p className="text-[8px] text-[#7b8490]">
                    جديد
                  </p>

                  <p className="mt-1 text-[21px] font-bold text-[#172333]">
                    342
                  </p>
                </div>

                <div className="flex h-[36px] w-[36px] items-center justify-center rounded-[6px] bg-[#e8f4ff] text-[#1765b5]">

                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 8v8M8 12h8" />
                  </svg>

                </div>

              </div>

              {/* قيد المراجعة */}
              <div className="flex items-center justify-between rounded-[8px] border border-[#edf0f5] bg-white px-4 py-4 shadow-[0_3px_12px_rgba(35,55,80,0.05)]">

                <div>
                  <p className="text-[8px] text-[#7b8490]">
                    قيد المراجعة
                  </p>

                  <p className="mt-1 text-[21px] font-bold text-[#172333]">
                    124
                  </p>
                </div>

                <div className="flex h-[36px] w-[36px] items-center justify-center rounded-[6px] bg-[#fff1dc] text-[#b57c31]">

                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>

                </div>

              </div>

              {/* تمت المقابلة */}
              <div className="flex items-center justify-between rounded-[8px] border border-[#edf0f5] bg-white px-4 py-4 shadow-[0_3px_12px_rgba(35,55,80,0.05)]">

                <div>
                  <p className="text-[8px] text-[#7b8490]">
                    تمت المقابلة
                  </p>

                  <p className="mt-1 text-[21px] font-bold text-[#172333]">
                    56
                  </p>
                </div>

                <div className="flex h-[36px] w-[36px] items-center justify-center rounded-[6px] bg-[#e4f5e9] text-[#3d8b59]">

                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="m8 12 2.5 2.5L16 9" />
                  </svg>

                </div>

              </div>

            </div>

            {/* =================================================
                أدوات البحث والفلاتر
            ================================================== */}
            <div className="mt-5 flex flex-col gap-3 rounded-[8px] border border-[#edf0f5] bg-white p-4 shadow-[0_3px_12px_rgba(35,55,80,0.04)] md:flex-row md:items-center md:justify-between">

              {/* البحث */}
              <div className="flex h-[34px] w-full items-center rounded-[5px] border border-[#e1e6ee] bg-white px-3 md:max-w-[320px]">

                <input
                  type="text"
                  placeholder="البحث عن متقدم..."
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

              {/* الفلاتر */}
              <div className="flex flex-wrap items-center gap-2">

                <button
                  type="button"
                  className="flex h-[30px] items-center gap-2 rounded-[5px] border border-[#e1e6ee] bg-white px-3 text-[8px] text-[#596575]"
                >
                  جميع الوظائف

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

                <button
                  type="button"
                  className="flex h-[30px] items-center gap-2 rounded-[5px] border border-[#e1e6ee] bg-white px-3 text-[8px] text-[#596575]"
                >
                  الحالة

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

                <button
                  type="button"
                  className="flex h-[30px] items-center gap-2 rounded-[5px] border border-[#e1e6ee] bg-white px-3 text-[8px] text-[#596575]"
                >
                  ترتيب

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

            </div>

            {/* =================================================
                بطاقات المتقدمين
            ================================================== */}
            <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-3">

              {/* أحمد محمود */}
              <article className="rounded-[8px] border border-[#edf0f5] bg-white p-4 shadow-[0_3px_12px_rgba(35,55,80,0.05)]">

                <div className="flex items-start justify-between">

                  <div className="flex items-center gap-3">

                    <div className="relative flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#d7e7f5] text-[#52718f]">

                      <svg
                        className="h-7 w-7"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      >
                        <circle cx="12" cy="8" r="3" />
                        <path d="M5 20c.7-3.2 3-5 7-5s6.3 1.8 7 5" />
                      </svg>

                      <span className="absolute bottom-0 right-0 h-[9px] w-[9px] rounded-full border-2 border-white bg-[#2bc56d]" />

                    </div>

                    <div>
                      <h2 className="text-[11px] font-bold text-[#283442]">
                        أحمد محمود
                      </h2>

                      <p className="mt-1 text-[8px] text-[#737d8b]">
                        مهندس برمجيات أول
                      </p>
                    </div>

                  </div>

                  <span className="rounded-full bg-[#fff1d9] px-2 py-1 text-[7px] font-semibold text-[#ad7c37]">
                    92%
                  </span>

                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">

                  <span className="rounded-full bg-[#edf4ff] px-2 py-1 text-[7px] text-[#557aa3]">
                    React
                  </span>

                  <span className="rounded-full bg-[#edf4ff] px-2 py-1 text-[7px] text-[#557aa3]">
                    Node.js
                  </span>

                  <span className="rounded-full bg-[#edf4ff] px-2 py-1 text-[7px] text-[#557aa3]">
                    JavaScript
                  </span>

                </div>

                <div className="mt-3 flex items-center justify-between text-[7px] text-[#737d8b]">

                  <span>
                    غزة، فلسطين
                  </span>

                  <span>
                    5 سنوات خبرة
                  </span>

                </div>

                <div className="mt-3 rounded-[6px] bg-[#fff7e7] px-3 py-2 text-[7px] leading-4 text-[#92723d]">
                  تطابق قوي مع متطلبات الوظيفة وخبرة مناسبة للمسمى الوظيفي.
                </div>

                <div className="mt-3 flex items-center gap-2">

                  <button
                    type="button"
                    className="flex-1 rounded-[5px] bg-[#0768bd] py-2 text-[8px] font-semibold text-white"
                  >
                    عرض الملف
                  </button>

                  <button
                    type="button"
                    className="flex h-[29px] w-[29px] items-center justify-center rounded-[5px] border border-[#e1e6ee] bg-white text-[#667384]"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M12 3v12" />
                      <path d="m7 10 5 5 5-5" />
                      <path d="M5 21h14" />
                    </svg>
                  </button>

                </div>

              </article>

              {/* سارة خالد */}
              <article className="rounded-[8px] border border-[#edf0f5] bg-white p-4 shadow-[0_3px_12px_rgba(35,55,80,0.05)]">

                <div className="flex items-start justify-between">

                  <div className="flex items-center gap-3">

                    <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#c8dbfa] text-[12px] font-semibold text-[#5274a4]">
                      س
                    </div>

                    <div>
                      <h2 className="text-[11px] font-bold text-[#283442]">
                        سارة خالد
                      </h2>

                      <p className="mt-1 text-[8px] text-[#737d8b]">
                        مصمم تجربة مستخدم
                      </p>
                    </div>

                  </div>

                  <span className="rounded-full bg-[#e5efff] px-2 py-1 text-[7px] font-semibold text-[#5277a5]">
                    75%
                  </span>

                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">

                  <span className="rounded-full bg-[#edf4ff] px-2 py-1 text-[7px] text-[#557aa3]">
                    UI/UX
                  </span>

                  <span className="rounded-full bg-[#edf4ff] px-2 py-1 text-[7px] text-[#557aa3]">
                    Figma
                  </span>

                  <span className="rounded-full bg-[#edf4ff] px-2 py-1 text-[7px] text-[#557aa3]">
                    User Research
                  </span>

                </div>

                <div className="mt-3 flex items-center justify-between text-[7px] text-[#737d8b]">

                  <span>
                    دبي، الإمارات
                  </span>

                  <span>
                    3 سنوات خبرة
                  </span>

                </div>

                <div className="mt-3 rounded-[6px] bg-[#fff7e7] px-3 py-2 text-[7px] leading-4 text-[#92723d]">
                  مرشحة مناسبة للوظيفة وتمتلك خبرة جيدة في تصميم تجربة المستخدم.
                </div>

                <div className="mt-3 flex items-center gap-2">

                  <button
                    type="button"
                    className="flex-1 rounded-[5px] bg-[#0768bd] py-2 text-[8px] font-semibold text-white"
                  >
                    عرض الملف
                  </button>

                  <button
                    type="button"
                    className="flex h-[29px] w-[29px] items-center justify-center rounded-[5px] border border-[#e1e6ee] bg-white text-[#667384]"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M12 3v12" />
                      <path d="m7 10 5 5 5-5" />
                      <path d="M5 21h14" />
                    </svg>
                  </button>

                </div>

              </article>

              {/* عمر عبدالمجيد */}
              <article className="rounded-[8px] border border-[#edf0f5] bg-white p-4 shadow-[0_3px_12px_rgba(35,55,80,0.05)]">

                <div className="flex items-start justify-between">

                  <div className="flex items-center gap-3">

                    <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#dce8fa] text-[12px] font-bold text-[#5274a4]">
                      ع
                    </div>

                    <div>
                      <h2 className="text-[11px] font-bold text-[#283442]">
                        عمر عبدالمجيد
                      </h2>

                      <p className="mt-1 text-[8px] text-[#737d8b]">
                        مهندس برمجيات
                      </p>
                    </div>

                  </div>

                  <span className="rounded-full bg-[#e3f5e8] px-2 py-1 text-[7px] font-semibold text-[#41835a]">
                    88%
                  </span>

                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">

                  <span className="rounded-full bg-[#edf4ff] px-2 py-1 text-[7px] text-[#557aa3]">
                    Python
                  </span>

                  <span className="rounded-full bg-[#edf4ff] px-2 py-1 text-[7px] text-[#557aa3]">
                    Django
                  </span>

                  <span className="rounded-full bg-[#edf4ff] px-2 py-1 text-[7px] text-[#557aa3]">
                    AWS
                  </span>

                </div>

                <div className="mt-3 flex items-center justify-between text-[7px] text-[#737d8b]">

                  <span>
                    جدة، السعودية
                  </span>

                  <span>
                    4 سنوات خبرة
                  </span>

                </div>

                <div className="mt-3 rounded-[6px] bg-[#edf7f0] px-3 py-2 text-[7px] leading-4 text-[#4c805f]">
                  يمتلك خبرة قوية في تطوير الأنظمة والعمل على تقنيات حديثة.
                </div>

                <div className="mt-3 flex items-center gap-2">

                  <button
                    type="button"
                    className="flex-1 rounded-[5px] border border-[#c7d9ec] bg-[#edf5ff] py-2 text-[8px] font-semibold text-[#3972aa]"
                  >
                    التقدم للمرشح
                  </button>

                  <button
                    type="button"
                    className="flex h-[29px] w-[29px] items-center justify-center rounded-[5px] border border-[#e1e6ee] bg-white text-[#667384]"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M12 3v12" />
                      <path d="m7 10 5 5 5-5" />
                      <path d="M5 21h14" />
                    </svg>
                  </button>

                </div>

              </article>

              {/* ياسر سعيد */}
              <article className="rounded-[8px] border border-[#edf0f5] bg-white p-4 shadow-[0_3px_12px_rgba(35,55,80,0.05)]">

                <div className="flex items-start justify-between">

                  <div className="flex items-center gap-3">

                    <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#eceff5] text-[12px] font-bold text-[#697586]">
                      ي
                    </div>

                    <div>
                      <h2 className="text-[11px] font-bold text-[#283442]">
                        ياسر سعيد
                      </h2>

                      <p className="mt-1 text-[8px] text-[#737d8b]">
                        مطور نظم
                      </p>
                    </div>

                  </div>

                  <span className="rounded-full bg-[#f7e6e6] px-2 py-1 text-[7px] font-semibold text-[#b45d5d]">
                    45%
                  </span>

                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">

                  <span className="rounded-full bg-[#f2f3f6] px-2 py-1 text-[7px] text-[#758091]">
                    PHP
                  </span>

                  <span className="rounded-full bg-[#f2f3f6] px-2 py-1 text-[7px] text-[#758091]">
                    Laravel
                  </span>

                </div>

                <div className="mt-3 flex items-center justify-between text-[7px] text-[#737d8b]">

                  <span>
                    غزة، فلسطين
                  </span>

                  <span>
                    سنتان خبرة
                  </span>

                </div>

                <div className="mt-3 rounded-[6px] bg-[#f8f1f1] px-3 py-2 text-[7px] leading-4 text-[#8b6767]">
                  نسبة التطابق منخفضة مع متطلبات الوظيفة الحالية.
                </div>

                <div className="mt-3 flex items-center gap-2">

                  <button
                    type="button"
                    className="flex-1 rounded-[5px] border border-[#dce1e9] bg-white py-2 text-[8px] font-semibold text-[#667384]"
                  >
                    عرض الملف
                  </button>

                  <button
                    type="button"
                    className="flex h-[29px] w-[29px] items-center justify-center rounded-[5px] border border-[#e1e6ee] bg-white text-[#667384]"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M12 3v12" />
                      <path d="m7 10 5 5 5-5" />
                      <path d="M5 21h14" />
                    </svg>
                  </button>

                </div>

              </article>

            </div>

            {/* =================================================
                Pagination
            ================================================== */}
            <div className="mt-7 flex items-center justify-center gap-3">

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

              <button
                type="button"
                className="flex h-[28px] w-[28px] items-center justify-center rounded-[5px] border border-[#e1e6ee] bg-white text-[8px] text-[#657080]"
              >
                2
              </button>

              <button
                type="button"
                className="flex h-[28px] w-[28px] items-center justify-center rounded-[5px] border border-[#e1e6ee] bg-white text-[8px] text-[#657080]"
              >
                3
              </button>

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

export default Applicants;