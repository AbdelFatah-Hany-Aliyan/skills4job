import { useNavigate } from "react-router-dom";

function EmployerMessages() {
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

          {/* القائمة */}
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

            {/* الرسائل - Active */}
            <button
              type="button"
              onClick={() => navigate("/employer-messages")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] bg-[#b9d3f5] px-4 text-[11px] font-bold text-[#1765b5] shadow-sm"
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

          {/* =====================================================
              محتوى الرسائل
          ====================================================== */}
          <div className="flex h-[calc(100vh-62px)] min-h-[600px]">

            {/* =================================================
                قائمة المحادثات
            ================================================== */}
            <section className="w-[270px] shrink-0 border-l border-[#e4e7ee] bg-[#fafaff]">

              {/* عنوان */}
              <div className="border-b border-[#e6e9ef] px-4 py-4">

                <h1 className="text-right text-[18px] font-bold text-[#202b39]">
                  الرسائل
                </h1>

                <div className="mt-3 flex h-[32px] items-center rounded-[5px] border border-[#e1e5ed] bg-white px-2">

                  <input
                    type="text"
                    placeholder="البحث عن رسالة..."
                    className="w-full bg-transparent text-right text-[8px] text-[#596575] outline-none placeholder:text-[#a0a7b1]"
                  />

                  <svg
                    className="h-3.5 w-3.5 text-[#7f8997]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-4-4" />
                  </svg>

                </div>

              </div>

              {/* المحادثات */}
              <div>

                {/* هيا معمر - Active */}
                <button
                  type="button"
                  className="flex w-full items-center gap-3 border-r-[3px] border-[#1768bd] bg-[#eef4ff] px-4 py-4 text-right"
                >

                  <div className="relative flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#dbe6f5] text-[11px] font-bold text-[#1768bd]">
                    هـ

                    <span className="absolute bottom-0 left-0 h-[8px] w-[8px] rounded-full border-2 border-white bg-[#39a66b]" />
                  </div>

                  <div className="min-w-0 flex-1">

                    <div className="flex items-center justify-between gap-2">

                      <h2 className="truncate text-[10px] font-bold text-[#283442]">
                        هيا معمر
                      </h2>

                      <span className="text-[7px] text-[#8a939f]">
                        10:30 ص
                      </span>

                    </div>

                    <p className="mt-1 truncate text-[8px] text-[#6f7987]">
                      مرحباً، أود الاستفسار عن الوظيفة...
                    </p>

                  </div>

                </button>

                {/* سارة خالد */}
                <button
                  type="button"
                  className="flex w-full items-center gap-3 border-b border-[#edf0f5] px-4 py-4 text-right transition hover:bg-[#f2f6fd]"
                >

                  <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#e4dcd6] text-[10px] font-bold text-[#765f51]">
                    س
                  </div>

                  <div className="min-w-0 flex-1">

                    <div className="flex items-center justify-between gap-2">

                      <h2 className="truncate text-[10px] font-semibold text-[#394454]">
                        سارة خالد
                      </h2>

                      <span className="text-[7px] text-[#929aa5]">
                        أمس
                      </span>

                    </div>

                    <p className="mt-1 truncate text-[8px] text-[#7b8490]">
                      هل يمكن تحديد موعد للمقابلة؟
                    </p>

                  </div>

                </button>

                {/* عمر عبدالسلام */}
                <button
                  type="button"
                  className="flex w-full items-center gap-3 border-b border-[#edf0f5] px-4 py-4 text-right transition hover:bg-[#f2f6fd]"
                >

                  <div className="relative flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#d8e4dd] text-[10px] font-bold text-[#4b725d]">
                    ع

                    <span className="absolute bottom-0 left-0 h-[8px] w-[8px] rounded-full border-2 border-white bg-[#39a66b]" />
                  </div>

                  <div className="min-w-0 flex-1">

                    <div className="flex items-center justify-between gap-2">

                      <h2 className="truncate text-[10px] font-semibold text-[#394454]">
                        عمر عبدالسلام
                      </h2>

                      <span className="text-[7px] text-[#929aa5]">
                        الاثنين
                      </span>

                    </div>

                    <p className="mt-1 truncate text-[8px] text-[#7b8490]">
                      أرسلت لك السيرة الذاتية المحدثة.
                    </p>

                  </div>

                </button>

              </div>

            </section>

            {/* =================================================
                المحادثة الحالية
            ================================================== */}
            <section className="flex min-w-0 flex-1 flex-col bg-white">

              {/* رأس المحادثة */}
              <div className="flex h-[70px] items-center justify-between border-b border-[#e6e9ef] px-5">

                <div className="flex items-center gap-3">

                  <div className="relative flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#dbe6f5] text-[12px] font-bold text-[#1768bd]">
                    هـ

                    <span className="absolute bottom-0 left-0 h-[9px] w-[9px] rounded-full border-2 border-white bg-[#39a66b]" />
                  </div>

                  <div>

                    <h2 className="text-right text-[12px] font-bold text-[#293545]">
                      هيا معمر
                    </h2>

                    <p className="mt-1 text-right text-[8px] text-[#39a66b]">
                      متصل الآن
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-4 text-[#657080]">

                  <button type="button">

                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.3 19.3 0 0 1-6-6A19.7 19.7 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7A2 2 0 0 1 22 16.9Z" />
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
                      <circle cx="12" cy="5" r="1" />
                      <circle cx="12" cy="12" r="1" />
                      <circle cx="12" cy="19" r="1" />
                    </svg>

                  </button>

                </div>

              </div>

              {/* الرسائل */}
              <div className="flex-1 overflow-y-auto bg-[#fcfcff] px-5 py-5">

                {/* اليوم */}
                <div className="mb-5 flex justify-center">

                  <span className="rounded-full bg-[#eef1f7] px-3 py-1 text-[7px] text-[#7b8490]">
                    اليوم
                  </span>

                </div>

                {/* رسالة هيا */}
                <div className="mb-4 flex justify-start">

                  <div className="max-w-[65%] rounded-[8px] rounded-tr-[2px] bg-[#1768bd] px-4 py-3 text-right text-[9px] leading-5 text-white shadow-sm">

                    مرحباً، أود الاستفسار عن الوظيفة المتاحة لديكم وهل ما زال التقديم مفتوحاً؟

                    <div className="mt-1 text-[6px] text-[#dcecff]">
                      10:30 ص
                    </div>

                  </div>

                </div>

                {/* رسالة الشركة */}
                <div className="mb-4 flex justify-end">

                  <div className="max-w-[65%] rounded-[8px] rounded-tl-[2px] bg-[#e9edfa] px-4 py-3 text-right text-[9px] leading-5 text-[#4e5968]">

                    أهلاً بك، نشكرك على هذه الرسالة. يمكنك التقديم على الوظيفة من خلال المنصة.

                    <div className="mt-1 text-[6px] text-[#929aa5]">
                      10:35 ص
                    </div>

                  </div>

                </div>

                {/* رسالة هيا */}
                <div className="mb-4 flex justify-start">

                  <div className="max-w-[65%] rounded-[8px] rounded-tr-[2px] bg-[#1768bd] px-4 py-3 text-right text-[9px] leading-5 text-white shadow-sm">

                    هل يمكنني أيضاً معرفة تفاصيل المقابلة والوقت المتوقع للرد؟

                    <div className="mt-1 text-[6px] text-[#dcecff]">
                      10:42 ص
                    </div>

                  </div>

                </div>

                {/* رسالة الشركة */}
                <div className="mb-4 flex justify-end">

                  <div className="max-w-[65%] rounded-[8px] rounded-tl-[2px] bg-[#e9edfa] px-4 py-3 text-right text-[9px] leading-5 text-[#4e5968]">

                    نعم، سيتم التواصل معك قريباً بعد مراجعة الطلب. شكراً لاهتمامك.

                    <div className="mt-1 text-[6px] text-[#929aa5]">
                      10:45 ص
                    </div>

                  </div>

                </div>

              </div>

              {/* مربع كتابة الرسالة */}
              <div className="border-t border-[#e6e9ef] bg-white px-4 py-3">

                <div className="flex items-center gap-2 rounded-[7px] border border-[#dfe4ec] bg-[#fbfbff] px-2 py-2">

                  <button
                    type="button"
                    className="flex h-[27px] w-[27px] items-center justify-center rounded-full bg-[#1768bd] text-white"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="m5 12 14-7-7 14-2-5-5-2Z" />
                    </svg>
                  </button>

                  <input
                    type="text"
                    placeholder="اكتب رسالتك..."
                    className="flex-1 bg-transparent px-2 text-right text-[9px] text-[#4e5968] outline-none placeholder:text-[#a1a8b3]"
                  />

                  <button
                    type="button"
                    className="text-[#7b8490]"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="m21 15-4.5-4.5L13 14l-3-3-7 7" />
                      <path d="M3 18V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9" />
                    </svg>
                  </button>

                </div>

              </div>

            </section>

          </div>

        </main>

      </div>
    </div>
  );
}

export default EmployerMessages;