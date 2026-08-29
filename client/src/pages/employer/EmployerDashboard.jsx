import { useNavigate } from "react-router-dom";

function EmployerDashboard() {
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

            {/* الشعار */}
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
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] bg-[#b9d3f5] px-4 text-[11px] font-bold text-[#1765b5] shadow-sm"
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
                <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V20h-2.6v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H5v-2.6h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1L8 6.6l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5V5h2.6v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.1v2.6h-.1a1.7 1.7 0 0 0-1.5 1.4Z"
                  />
              </svg>
            </button>

          </nav>

          {/* =================================================
              الجزء السفلي
          ================================================== */}
          <div className="mt-auto px-3 pb-4">

            {/* إضافة وظيفة */}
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

            {/* تسجيل الخروج */}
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

            {/* اليسار */}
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
              محتوى لوحة التحكم
          ================================================== */}
          <div className="px-5 py-6 lg:px-7">

            {/* العنوان */}
            <div className="flex items-start justify-between">

              <div>
                <h1 className="text-[23px] font-bold text-[#202b39]">
                  مرحباً بك، فريق الموارد البشرية
                </h1>

                <p className="mt-2 text-[10px] text-[#858e9b]">
                  نظرة عامة على نشاط التوظيف الخاص بك اليوم.
                </p>
              </div>

              <button
                type="button"
                className="flex h-[32px] items-center gap-2 rounded-[5px] bg-[#e8f0ff] px-3 text-[9px] font-semibold text-[#496f9f]"
              >
                تصدير التقرير

                <svg
                  className="h-3 w-3"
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

            {/* =================================================
                بطاقات الإحصائيات
            ================================================== */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

              {/* الوظائف النشطة */}
              <div className="relative rounded-[8px] border border-[#edf0f5] bg-white p-5 shadow-[0_3px_12px_rgba(35,55,80,0.05)]">

                <span className="absolute left-5 top-5 rounded-full bg-[#edf5ff] px-2 py-1 text-[7px] font-semibold text-[#4c83bd]">
                  +2 هذا الأسبوع
                </span>

                <div className="mr-auto flex h-[38px] w-[38px] items-center justify-center rounded-[6px] bg-[#dbe9ff] text-[#1765b5]">

                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="3" y="7" width="18" height="13" rx="2" />
                    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>

                </div>

                <p className="mt-4 text-[9px] text-[#7b8490]">
                  الوظائف النشطة
                </p>

                <p className="mt-1 text-[25px] font-bold text-[#172333]">
                  14
                </p>

              </div>

              {/* إجمالي المتقدمين */}
              <div className="relative rounded-[8px] border border-[#edf0f5] bg-white p-5 shadow-[0_3px_12px_rgba(35,55,80,0.05)]">

                <span className="absolute left-5 top-5 rounded-full bg-[#e9f5ff] px-2 py-1 text-[7px] font-semibold text-[#3b78b5]">
                  +15%
                </span>

                <div className="mr-auto flex h-[38px] w-[38px] items-center justify-center rounded-[6px] bg-[#cbdcff] text-[#1765b5]">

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

                <p className="mt-4 text-[9px] text-[#7b8490]">
                  إجمالي المتقدمين
                </p>

                <p className="mt-1 text-[25px] font-bold text-[#172333]">
                  342
                </p>

              </div>

              {/* المقابلات المجدولة */}
              <div className="relative rounded-[8px] border border-[#edf0f5] bg-white p-5 shadow-[0_3px_12px_rgba(35,55,80,0.05)]">

                <span className="absolute left-5 top-5 rounded-full bg-[#fff4e6] px-2 py-1 text-[7px] font-semibold text-[#aa8754]">
                  هذا الأسبوع
                </span>

                <div className="mr-auto flex h-[38px] w-[38px] items-center justify-center rounded-[6px] bg-[#ffead5] text-[#b67938]">

                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M7 3v4M17 3v4M3 10h18" />
                    <path d="M8 14h3M8 17h5" />
                  </svg>

                </div>

                <p className="mt-4 text-[9px] text-[#7b8490]">
                  المقابلات المجدولة
                </p>

                <p className="mt-1 text-[25px] font-bold text-[#172333]">
                  8
                </p>

              </div>

            </div>

            {/* =================================================
                القسم السفلي
            ================================================== */}
            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_280px]">

              {/* =================================================
                  أحدث المتقدمين
              ================================================== */}
              <section className="rounded-[8px] border border-[#edf0f5] bg-white shadow-[0_3px_12px_rgba(35,55,80,0.04)]">

                <div className="flex items-center justify-between border-b border-[#edf0f5] px-5 py-4">

                  <h2 className="text-[18px] font-bold text-[#202b39]">
                    أحدث المتقدمين
                  </h2>

                  <button
                    type="button"
                    onClick={() => navigate("/applicants")}
                    className="text-[9px] text-[#5480ad]"
                  >
                    عرض الكل
                  </button>

                </div>

                {/* المتقدم الأول */}
                <div className="flex items-center justify-between border-b border-[#f0f2f6] px-5 py-4">

                  <div className="flex items-center gap-3">

                    <div className="relative flex h-[38px] w-[38px] items-center justify-center overflow-hidden rounded-full bg-[#d7e7f5] text-[10px] text-[#52718f]">
                      <svg
                        className="h-6 w-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      >
                        <circle cx="12" cy="8" r="3" />
                        <path d="M5 20c.7-3.2 3-5 7-5s6.3 1.8 7 5" />
                      </svg>

                      <span className="absolute bottom-0 right-0 h-[8px] w-[8px] rounded-full border-2 border-white bg-[#2bc56d]" />
                    </div>

                    <div>
                      <h3 className="text-[11px] font-bold text-[#283442]">
                        أحمد محمود
                      </h3>

                      <p className="mt-1 text-[9px] text-[#737d8b]">
                        مهندس برمجيات أول
                      </p>

                      <div className="mt-2 flex gap-1">
                        <span className="rounded-[3px] bg-[#f0f4fa] px-2 py-1 text-[6px] text-[#75839a]">
                          React
                        </span>

                        <span className="rounded-[3px] bg-[#f0f4fa] px-2 py-1 text-[6px] text-[#75839a]">
                          Node.js
                        </span>

                        <span className="rounded-[3px] bg-[#f0f4fa] px-2 py-1 text-[6px] text-[#75839a]">
                          5 سنوات خبرة
                        </span>
                      </div>
                    </div>

                  </div>

                  <div className="flex items-center gap-3">

                    <span className="rounded-full bg-[#fff2d9] px-3 py-1 text-[8px] font-semibold text-[#b27d35]">
                      92% تطابق
                    </span>

                    <button
                      type="button"
                      onClick={() => navigate("/applicants")}
                      className="rounded-[5px] bg-[#eaf3ff] px-3 py-2 text-[8px] font-semibold text-[#5680aa]"
                    >
                      مراجعة
                    </button>

                  </div>

                </div>

                {/* المتقدم الثاني */}
                <div className="flex items-center justify-between px-5 py-4">

                  <div className="flex items-center gap-3">

                    <div className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#c8dbfa] text-[9px] font-semibold text-[#5274a4]">
                      س
                    </div>

                    <div>
                      <h3 className="text-[11px] font-bold text-[#283442]">
                        سارة خالد
                      </h3>

                      <p className="mt-1 text-[9px] text-[#737d8b]">
                        مصمم تجربة مستخدم
                      </p>

                      <div className="mt-2 flex gap-1">
                        <span className="rounded-[3px] bg-[#f0f4fa] px-2 py-1 text-[6px] text-[#75839a]">
                          UI/UX
                        </span>

                        <span className="rounded-[3px] bg-[#f0f4fa] px-2 py-1 text-[6px] text-[#75839a]">
                          Figma
                        </span>
                      </div>
                    </div>

                  </div>

                  <div className="flex items-center gap-3">

                    <span className="rounded-full bg-[#fff2d9] px-3 py-1 text-[8px] font-semibold text-[#b27d35]">
                      85% تطابق
                    </span>

                    <button
                      type="button"
                      onClick={() => navigate("/applicants")}
                      className="rounded-[5px] bg-[#eaf3ff] px-3 py-2 text-[8px] font-semibold text-[#5680aa]"
                    >
                      مراجعة
                    </button>

                  </div>

                </div>

              </section>

              {/* =================================================
                  الوظائف المنشورة
              ================================================== */}
              <section className="rounded-[8px] border border-[#edf0f5] bg-white p-4 shadow-[0_3px_12px_rgba(35,55,80,0.04)]">

                <h2 className="mb-4 text-[18px] font-bold text-[#202b39]">
                  الوظائف المنشورة
                </h2>

                {/* الوظيفة الأولى */}
                <div className="rounded-[6px] border border-[#edf0f5] p-3">

                  <div className="flex items-start justify-between gap-2">

                    <div>
                      <h3 className="text-[10px] font-bold text-[#283442]">
                        مهندس برمجيات أول
                      </h3>

                      <p className="mt-1 text-[8px] text-[#737d8b]">
                        الرياض، العمل عن بعد
                      </p>
                    </div>

                    <span className="rounded-[4px] bg-[#e8f5ec] px-2 py-1 text-[7px] font-semibold text-[#3b8a59]">
                      نشطة
                    </span>

                  </div>

                  <div className="mt-4 flex items-center justify-between text-[7px] text-[#788393]">

                    <span className="flex items-center gap-1">
                      <svg
                        className="h-3 w-3 text-[#1765b5]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                      منذ يومين
                    </span>

                    <span className="flex items-center gap-1">
                      <svg
                        className="h-3 w-3 text-[#1765b5]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <circle cx="9" cy="8" r="3" />
                        <path d="M3.5 20c.5-3.2 2.5-5 5.5-5s5 1.8 5.5 5" />
                      </svg>
                      45 متقدم
                    </span>

                  </div>

                </div>

                {/* الوظيفة الثانية */}
                <div className="mt-3 rounded-[6px] border border-[#edf0f5] p-3">

                  <div className="flex items-start justify-between gap-2">

                    <div>
                      <h3 className="text-[10px] font-bold text-[#283442]">
                        مدير تسويق رقمي
                      </h3>

                      <p className="mt-1 text-[8px] text-[#737d8b]">
                        جدة، حضوري
                      </p>
                    </div>

                    <span className="rounded-[4px] bg-[#fff5df] px-2 py-1 text-[7px] font-semibold text-[#b38742]">
                      مراجعة
                    </span>

                  </div>

                  <div className="mt-4 flex items-center justify-between text-[7px] text-[#788393]">

                    <span className="flex items-center gap-1">
                      <svg
                        className="h-3 w-3 text-[#a77b36]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                      منذ أسبوع
                    </span>

                    <span className="flex items-center gap-1">
                      <svg
                        className="h-3 w-3 text-[#1765b5]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <circle cx="9" cy="8" r="3" />
                        <path d="M3.5 20c.5-3.2 2.5-5 5.5-5s5 1.8 5.5 5" />
                      </svg>
                      12 متقدم
                    </span>

                  </div>

                </div>

                {/* إدارة جميع الوظائف */}
                <button
                  type="button"
                  onClick={() => navigate("/employer-jobs")}
                  className="mt-3 h-[34px] w-full rounded-[5px] border border-[#b9cfe8] bg-white text-[9px] font-semibold text-[#2870ae] transition hover:bg-[#eef5ff]"
                >
                  إدارة جميع الوظائف
                </button>

              </section>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default EmployerDashboard;