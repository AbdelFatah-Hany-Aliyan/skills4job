import { useNavigate } from "react-router-dom";

function ProfileComplete() {
  const navigate = useNavigate();

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#faf9ff] font-sans text-[#263447]"
    >
      {/* =========================
          المحتوى
      ========================== */}
      <main className="flex min-h-screen items-center justify-center px-4 py-10">

        <section className="w-full max-w-[520px] rounded-[10px] border border-[#edf0f5] bg-white px-5 py-6 shadow-[0_4px_18px_rgba(35,55,80,0.08)] md:px-6 md:py-7">

          {/* =========================
              علامة النجاح
          ========================== */}
          <div className="flex justify-center">

            <div className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#dce9ff]">

              <div className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#1768bd]">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                  className="h-[15px] w-[15px]"
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>

              </div>

            </div>

          </div>

          {/* =========================
              العنوان
          ========================== */}
          <h1 className="mt-4 text-center text-[20px] font-bold text-[#1762a9]">
            اكتمل ملف الشركة بنجاح!
          </h1>

          <p className="mt-2 text-center text-[9px] leading-5 text-[#7a8491]">
            لقد قمت بإضافة جميع المعلومات الضرورية لشركتك. يمكنك الآن البدء في نشر الوظائف.
          </p>

          {/* =========================
              نسبة اكتمال الملف
          ========================== */}
          <div className="mt-5">

            <div className="mb-1 flex items-center justify-between">

              <span className="text-[8px] font-semibold text-[#1768bd]">
                اكتمال الملف
              </span>

              <span className="text-[8px] font-semibold text-[#1768bd]">
                100%
              </span>

            </div>

            <div className="h-[5px] w-full overflow-hidden rounded-full bg-[#e3e9f3]">

              <div className="h-full w-full rounded-full bg-[#1768bd]" />

            </div>

          </div>

          {/* =========================
              ملخص البيانات
          ========================== */}
          <div className="mt-5 rounded-[5px] border border-[#dfe5ee] bg-[#fbfbff] px-4 py-3">

            <h2 className="text-right text-[12px] font-bold text-[#303b48]">
              ملخص البيانات
            </h2>

            {/* المعلومات الأساسية للشركة */}
            <div className="mt-3 flex items-center gap-2 py-1.5">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1768bd"
                strokeWidth="1.7"
                className="h-[14px] w-[14px] shrink-0"
              >
                <rect
                  x="5"
                  y="3"
                  width="14"
                  height="18"
                  rx="1.5"
                />

                <path d="M8 7h8M8 11h8M8 15h5" />
              </svg>

              <span className="text-[9px] text-[#596575]">
                المعلومات الأساسية للشركة (مكتملة)
              </span>

            </div>

            {/* تفاصيل الموقع والتواصل */}
            <div className="flex items-center gap-2 py-1.5">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1768bd"
                strokeWidth="1.7"
                className="h-[14px] w-[14px] shrink-0"
              >
                <path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z" />

                <circle
                  cx="12"
                  cy="9"
                  r="2.2"
                />
              </svg>

              <span className="text-[9px] text-[#596575]">
                تفاصيل الموقع والتواصل (مكتملة)
              </span>

            </div>

            {/* التفاصيل المهنية */}
            <div className="flex items-center gap-2 py-1.5">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1768bd"
                strokeWidth="1.7"
                className="h-[14px] w-[14px] shrink-0"
              >
                <rect
                  x="4"
                  y="7"
                  width="16"
                  height="12"
                  rx="2"
                />

                <path d="M9 7V5h6v2" />
              </svg>

              <span className="text-[9px] text-[#596575]">
                التفاصيل المهنية (مكتملة)
              </span>

            </div>

            {/* التوثيق والتحقق */}
            <div className="flex items-center gap-2 py-1.5">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1768bd"
                strokeWidth="1.7"
                className="h-[14px] w-[14px] shrink-0"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                />

                <path d="m8 12 2.5 2.5L16 9" />
              </svg>

              <span className="text-[9px] text-[#596575]">
                التوثيق والتحقق (مكتملة)
              </span>

            </div>

          </div>

          {/* =========================
              الأزرار
          ========================== */}
          <div className="mt-5 flex items-center justify-between gap-3">

            {/* الانتقال إلى لوحة التحكم */}
            <button
              type="button"
              onClick={() => navigate("/employer-dashboard")}
              className="flex h-[34px] items-center justify-center gap-1.5 rounded-[5px] bg-[#1768bd] px-4 text-[9px] font-semibold text-white shadow-[0_3px_8px_rgba(23,104,189,0.18)] transition hover:bg-[#12599f]"
            >
              الانتقال إلى لوحة التحكم

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-[13px] w-[13px]"
              >
                <path d="M19 12H5" />

                <path d="m12 19-7-7 7-7" />
              </svg>

            </button>

            {/* رجوع */}
            <button
              type="button"
              onClick={() => navigate("/company-verification")}
              className="flex h-[34px] items-center justify-center gap-1.5 rounded-[5px] bg-[#e8edf7] px-5 text-[9px] font-medium text-[#53606f] transition hover:bg-[#dce4f2]"
            >
              رجوع

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-[13px] w-[13px]"
              >
                <path d="M5 12h14" />

                <path d="m12 5 7 7-7 7" />
              </svg>

            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default ProfileComplete;