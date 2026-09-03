import { useNavigate } from "react-router-dom";

function ApplicationSuccess() {
  const navigate = useNavigate();

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f7f8fc] font-sans text-[#263447]"
    >
      <div className="flex min-h-screen">

        {/* =====================================================
            Sidebar
        ====================================================== */}
        <aside className="hidden w-[245px] shrink-0 border-l border-[#dfe4ec] bg-[#fbfbff] lg:flex lg:flex-col">

          {/* Logo */}
          <div className="border-b border-[#e3e7ee] px-[20px] py-[16px]">
            <div className="text-right">
              <h1 className="text-[17px] font-bold text-[#145da6]">
                Skill4Job
              </h1>

              <p className="mt-[1px] text-[9px] text-[#737d89]">
                منصة التوظيف الذكية
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="mt-[20px] px-[13px]">

            {/* Dashboard */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-dashboard")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-[13px] text-[11px] text-[#596575] transition hover:bg-[#eef3f9]"
            >
              <span>لوحة التحكم</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-[16px] w-[16px]"
              >
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </button>

            {/* Jobs */}
            <button
              type="button"
              onClick={() => navigate("/jobs")}
              className="mt-[7px] flex h-[39px] w-full items-center justify-between rounded-[6px] px-[13px] text-[11px] text-[#596575] transition hover:bg-[#eef3f9]"
            >
              <span>الوظائف</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[16px] w-[16px]"
              >
                <rect x="4" y="5" width="16" height="15" rx="2" />
                <path d="M8 5V3h8v2" />
              </svg>
            </button>

            {/* CV Analysis */}
            <button
              type="button"
              onClick={() => navigate("/cv-analysis-package")}
              className="mt-[7px] flex h-[39px] w-full items-center justify-between rounded-[6px] px-[13px] text-[11px] text-[#596575] transition hover:bg-[#eef3f9]"
            >
              <span>تحليل السيرة الذاتية</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[16px] w-[16px]"
              >
                <path d="M6 3h9l4 4v14H6z" />
                <path d="M14 3v5h5" />
                <path d="M9 13h6M9 16h5" />
              </svg>
            </button>

            {/* My Applications */}
            <button
              type="button"
              onClick={() => navigate("/my-applications")}
              className="mt-[7px] flex h-[39px] w-full items-center justify-between rounded-[6px] px-[13px] text-[11px] text-[#596575] transition hover:bg-[#eef3f9]"
            >
              <span>طلباتي</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[16px] w-[16px]"
              >
                <rect x="5" y="3" width="14" height="18" rx="2" />
                <path d="M9 7h6M9 11h6M9 15h4" />
              </svg>
            </button>

            {/* Profile */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-profile")}
              className="mt-[7px] flex h-[39px] w-full items-center justify-between rounded-[6px] px-[13px] text-[11px] text-[#596575] transition hover:bg-[#eef3f9]"
            >
              <span>الملف الشخصي</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[16px] w-[16px]"
              >
                <circle cx="12" cy="8" r="3" />
                <path d="M5 21c.8-4 3.1-6 7-6s6.2 2 7 6" />
              </svg>
            </button>

            {/* Messages */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-messages")}
              className="mt-[7px] flex h-[39px] w-full items-center justify-between rounded-[6px] px-[13px] text-[11px] text-[#596575] transition hover:bg-[#eef3f9]"
            >
              <span>الرسائل</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[16px] w-[16px]"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </button>

            {/* Settings */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-settings")}
              className="mt-[7px] flex h-[39px] w-full items-center justify-between rounded-[6px] px-[13px] text-[11px] text-[#596575] transition hover:bg-[#eef3f9]"
            >
              <span>الإعدادات</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[16px] w-[16px]"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M19 12a7 7 0 0 0-.2-1.7l2-1.5-2-3.4-2.4 1a8 8 0 0 0-2.9-1.7L13.2 2H9.3l-.4 2.7A8 8 0 0 0 6 6.4l-2.4-1-2 3.4 2 1.5a7 7 0 0 0-.2 1.7c0 .6.1 1.2.2 1.7l-2 1.5 2 3.4 2.4-1a8 8 0 0 0 2.9 1.7l.4 2.7h3.9l.4-2.7a8 8 0 0 0 2.9-1.7l2.4 1 2-3.4-2-1.5c.1-.5.2-1.1.2-1.7Z" />
              </svg>
            </button>

          </nav>

          {/* Bottom */}
          <div className="mt-auto border-t border-[#e1e5ed] px-[14px] py-[16px]">

            {/* Upgrade */}
            <button
              type="button"
              onClick={() => navigate("/cv-analysis-package")}
              className="flex h-[39px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#a85c00] text-[11px] font-bold text-white shadow-[0_3px_8px_rgba(168,92,0,0.15)] transition hover:bg-[#934f00]"
            >
              <span>ترقية الباقة</span>

              <span className="text-[14px]">
                ✦
              </span>
            </button>

            {/* Logout */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-login")}
              className="mt-[10px] flex w-full items-center justify-center gap-2 py-[6px] text-[11px] text-[#a34b4b] transition hover:text-[#863b3b]"
            >
              <span>تسجيل الخروج</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[15px] w-[15px]"
              >
                <path d="M10 17l5-5-5-5" />
                <path d="M15 12H3" />
                <path d="M3 5v14a2 2 0 0 0 2 2h7" />
              </svg>
            </button>

          </div>
        </aside>

        {/* =====================================================
            Main Content
        ====================================================== */}
        <main className="flex flex-1 items-center justify-center px-[20px] py-[35px]">

          <div className="w-full max-w-[500px]">

            {/* Success Card */}
            <section className="rounded-[10px] border border-[#e0e5ec] bg-white px-[25px] py-[28px] text-center shadow-[0_5px_20px_rgba(39,57,82,0.08)]">

              {/* Success Icon */}
              <div className="mx-auto flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#e7f8ed]">

                <div className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#24ad5a]">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-[20px] w-[20px]"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>

                </div>

              </div>

              {/* Success Title */}
              <h1 className="mt-[17px] text-[22px] font-bold text-[#145da6]">
                تم إرسال طلبك بنجاح!
              </h1>

              {/* Description */}
              <p className="mx-auto mt-[8px] max-w-[390px] text-[9px] leading-6 text-[#737d89]">

                شكراً لتقديمك، تم استلام طلبك لوظيفة{" "}
                <span className="font-bold text-[#2869a9]">
                  مهندس برمجيات أول
                </span>{" "}
                وسيقوم فريق التوظيف بمراجعته قريباً.

              </p>

              {/* Next Steps */}
              <div className="mt-[17px] rounded-[6px] border border-[#d9e2f2] bg-[#edf4ff] px-[12px] py-[11px] text-right">

                <div className="flex items-center gap-2">

                  <h2 className="text-[11px] font-bold text-[#354052]">
                    الخطوات التالية
                  </h2>

                  <div className="flex h-[14px] w-[14px] items-center justify-center rounded-full border border-[#4779ae] text-[8px] font-bold text-[#4779ae]">
                    i
                  </div>

                </div>

                {/* Step 1 */}
                <div className="mt-[9px] flex items-start gap-[8px]">

                  <div className="flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full bg-[#2870b6] text-[8px] font-bold text-white">
                    1
                  </div>

                  <p className="text-[7px] leading-5 text-[#66788c]">
                    يمكنك متابعة حالة طلبك من خلال صفحة "طلباتي".
                  </p>

                </div>

                {/* Step 2 */}
                <div className="mt-[5px] flex items-start gap-[8px]">

                  <div className="flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full bg-[#2870b6] text-[8px] font-bold text-white">
                    2
                  </div>

                  <p className="text-[7px] leading-5 text-[#66788c]">
                    سيتم إخطارك عبر البريد الإلكتروني والرسائل في حال تم اختيارك للمقابلة.
                  </p>

                </div>

              </div>

              {/* Buttons */}
              <div className="mt-[17px] grid grid-cols-1 gap-[8px] sm:grid-cols-2">

                {/* My Applications */}
                <button
                  type="button"
                  onClick={() => navigate("/my-applications")}
                  className="flex h-[36px] items-center justify-center gap-2 rounded-[5px] bg-[#0969bd] text-[9px] font-bold text-white shadow-[0_3px_7px_rgba(9,105,189,0.15)] transition hover:bg-[#075ca7]"
                >

                  <span>
                    الانتقال إلى طلباتي
                  </span>

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-[14px] w-[14px]"
                  >
                    <rect x="5" y="3" width="14" height="18" rx="2" />
                    <path d="M9 7h6M9 11h6M9 15h4" />
                  </svg>

                </button>

                {/* Explore Jobs */}
                <button
                  type="button"
                  onClick={() => navigate("/jobs")}
                  className="flex h-[36px] items-center justify-center gap-2 rounded-[5px] bg-[#e4eefb] text-[9px] font-bold text-[#2865a4] transition hover:bg-[#d9e8f9]"
                >

                  <span>
                    استكشاف المزيد من الوظائف
                  </span>

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-[14px] w-[14px]"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m16 16 4 4" />
                  </svg>

                </button>

              </div>

              {/* Application Number */}
              <div className="mt-[17px] border-t border-[#edf0f4] pt-[11px]">

                <p className="text-[7px] text-[#8a949f]">
                  رقم الطلب:{" "}
                  <span className="font-semibold text-[#6c7784]">
                    APP-2023-894274
                  </span>
                </p>

              </div>

            </section>

          </div>

        </main>

      </div>
    </div>
  );
}

export default ApplicationSuccess;