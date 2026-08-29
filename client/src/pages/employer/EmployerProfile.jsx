import { useNavigate } from "react-router-dom";

function EmployerProfile() {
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
        <aside className="hidden w-[240px] shrink-0 border-l border-[#e5e7ef] bg-[#eef2ff] md:flex md:flex-col">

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
              شركة الحلول التقنية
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
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-4 text-[11px] text-[#4f5968] transition hover:bg-white/60"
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

            {/* الوظائف */}
            <button
              type="button"
              onClick={() => navigate("/employer-jobs")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-4 text-[11px] text-[#4f5968] transition hover:bg-white/60"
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
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-4 text-[11px] text-[#4f5968] transition hover:bg-white/60"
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
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-4 text-[11px] text-[#4f5968] transition hover:bg-white/60"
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

            {/* الملف الشخصي - Active */}
            <button
              type="button"
              onClick={() => navigate("/employer-profile")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] bg-[#b9d3f5] px-4 text-[11px] font-bold text-[#1765b5] shadow-sm"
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
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-4 text-[11px] text-[#4f5968] transition hover:bg-white/60"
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

                <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V20h-2.6v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H5v-2.6h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1L8 6.6l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5V5h2.6v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0-1.5 1.4Z" />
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
                <span>شركة الحلول التقنية</span>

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
              محتوى الملف الشخصي
          ================================================== */}
          <div className="px-5 py-6 lg:px-7">

            {/* =================================================
                بطاقة رأس الشركة
            ================================================== */}
            <section className="overflow-hidden rounded-[8px] border border-[#dfe5ee] bg-white shadow-[0_3px_12px_rgba(35,55,80,0.04)]">

              <div className="flex items-center justify-between bg-[#edf3ff] px-4 py-3">

                {/* معلومات الشركة */}
                <div className="flex items-center gap-3">

                  <div className="flex h-[55px] w-[55px] items-center justify-center rounded-[6px] border border-[#dce4f0] bg-white">

                    <svg
                      className="h-8 w-8 text-[#6d87a6]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    >
                      <rect x="5" y="4" width="14" height="16" rx="1.5" />
                      <path d="M8 8h8M8 12h8M8 16h5" />
                    </svg>

                  </div>

                  <div>

                    <h1 className="text-[18px] font-bold text-[#263b50]">
                      شركة الحلول التقنية
                    </h1>

                    <div className="mt-1 flex flex-wrap items-center gap-3 text-[8px] text-[#667384]">

                      <span>
                        تكنولوجيا المعلومات
                      </span>

                      <span>
                        •
                      </span>

                      <span>
                        الرياض، المملكة العربية السعودية
                      </span>

                    </div>

                  </div>

                </div>

                {/* تعديل ملف الشركة */}
                <button
                  type="button"
                  onClick={() => navigate("/company-info")}
                  className="flex items-center gap-1.5 rounded-[5px] bg-[#dce9ff] px-3 py-2 text-[8px] font-semibold text-[#1765b5] transition hover:bg-[#cfe1ff]"
                >
                  تعديل ملف الشركة

                  <svg
                    className="h-3 w-3"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="m4 20 4.2-1 10.2-10.2a2 2 0 0 0-2.8-2.8L5.4 16.2 4 20Z" />
                  </svg>

                </button>

              </div>

            </section>

            {/* =================================================
                القسم الرئيسي
            ================================================== */}
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_280px]">

              {/* =================================================
                  عن الشركة
              ================================================== */}
              <section className="rounded-[8px] border border-[#e0e5ed] bg-white p-5 shadow-[0_3px_12px_rgba(35,55,80,0.04)]">

                <h2 className="flex items-center gap-2 text-[12px] font-bold text-[#303b48]">

                  <svg
                    className="h-4 w-4 text-[#1768bd]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 10v6" />
                    <circle
                      cx="12"
                      cy="7"
                      r=".7"
                      fill="currentColor"
                    />
                  </svg>

                  عن الشركة

                </h2>

                <p className="mt-4 text-[10px] leading-6 text-[#596575]">
                  نحن شركة تقنية متخصصة في تقديم الحلول التقنية
                  المبتكرة التي تساعد المؤسسات على تحقيق التحول
                  الرقمي وتعزيز كفاءة أعمالها. تأسست الشركة عام 2010
                  ونقدم خدماتنا في مجالات تطوير البرمجيات، الحلول
                  السحابية، والذكاء الاصطناعي، ونسعى دائماً إلى تقديم
                  حلول تقنية مبتكرة تتناسب مع احتياجات عملائنا.
                </p>

                <p className="mt-3 text-[10px] leading-6 text-[#596575]">
                  نؤمن بأن التقنية هي المحرك الأساسي للنمو والتطور،
                  ونعمل على بناء بيئة عمل تساعد فرقنا على الإبداع
                  والتطوير المستمر.
                </p>

              </section>

              {/* =================================================
                  الوظائف النشطة
              ================================================== */}
              <section className="rounded-[8px] border border-[#dfe5ee] bg-[#dce9ff] p-4 shadow-[0_3px_12px_rgba(35,55,80,0.04)]">

                <div className="flex items-center gap-2">

                  <svg
                    className="h-5 w-5 text-[#0768bd]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="3" y="7" width="18" height="13" rx="2" />
                    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>

                  <h2 className="text-[12px] font-bold text-[#263f5b]">
                    الوظائف النشطة
                  </h2>

                </div>

                <p className="mt-3 text-[8px] text-[#667384]">
                  فرص العمل المتاحة حالياً
                </p>

                <p className="mt-2 text-[26px] font-bold text-[#1768bd]">
                  12
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/employer-jobs")}
                  className="mt-3 h-[30px] w-full rounded-[5px] bg-white text-[9px] font-semibold text-[#1765b5] shadow-sm transition hover:bg-[#f8fbff]"
                >
                  إدارة الوظائف
                </button>

              </section>

            </div>

            {/* =================================================
                معلومات التواصل
            ================================================== */}
            <section className="mt-4 ml-auto w-full max-w-[280px] rounded-[8px] border border-[#dfe5ee] bg-white p-4 shadow-[0_3px_12px_rgba(35,55,80,0.04)]">

              <h2 className="flex items-center gap-2 text-[12px] font-bold text-[#303b48]">

                <svg
                  className="h-4 w-4 text-[#1768bd]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M4 5h16v14H4z" />
                  <path d="m5 7 7 5 7-5" />
                </svg>

                معلومات التواصل

              </h2>

              {/* البريد */}
              <div className="mt-4 flex items-center gap-3">

                <div className="flex h-[25px] w-[25px] items-center justify-center rounded-full bg-[#edf4ff] text-[#1768bd]">

                  <svg
                    className="h-3 w-3"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>

                </div>

                <div>
                  <p className="text-[8px] text-[#9299a3]">
                    البريد الإلكتروني
                  </p>

                  <p
                    dir="ltr"
                    className="mt-1 text-[8px] text-[#596575]"
                  >
                    contact@techsolutions.com
                  </p>
                </div>

              </div>

              {/* الهاتف */}
              <div className="mt-4 flex items-center gap-3">

                <div className="flex h-[25px] w-[25px] items-center justify-center rounded-full bg-[#edf4ff] text-[#1768bd]">

                  <svg
                    className="h-3 w-3"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M6 3h3l2 5-2 2c1.5 3 3 4.5 6 6l2-2 5 2v3c0 1-1 2-2 2C10 21 3 14 3 4c0-1 1-1 3-1Z" />
                  </svg>

                </div>

                <div>
                  <p className="text-[8px] text-[#9299a3]">
                    الهاتف
                  </p>

                  <p
                    dir="ltr"
                    className="mt-1 text-[8px] text-[#596575]"
                  >
                    +966 11 234 5678
                  </p>
                </div>

              </div>

              {/* الموقع */}
              <div className="mt-4 flex items-center gap-3">

                <div className="flex h-[25px] w-[25px] items-center justify-center rounded-full bg-[#edf4ff] text-[#1768bd]">

                  <svg
                    className="h-3 w-3"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18" />
                    <path d="M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9S9.5 5.5 12 3Z" />
                  </svg>

                </div>

                <div>
                  <p className="text-[8px] text-[#9299a3]">
                    الموقع الإلكتروني
                  </p>

                  <p
                    dir="ltr"
                    className="mt-1 text-[8px] text-[#596575]"
                  >
                    www.techsolutions.com.sa
                  </p>
                </div>

              </div>

            </section>

          </div>

        </main>

      </div>
    </div>
  );
}

export default EmployerProfile;