import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ApplicationVerification() {
  const navigate = useNavigate();

  // حالة السيرة الذاتية
  const [cvUploaded, setCvUploaded] = useState(true);

  // رسالة الخطأ
  const [error, setError] = useState("");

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
              className="mt-[7px] flex h-[39px] w-full items-center justify-between rounded-[6px] bg-[#e3ecfa] px-[13px] text-[11px] font-bold text-[#145da6]"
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
                <path d="M19 12a7 7 0 0 0-.2-1.7l-2-1.5-2 3.4 2 1.5a7 7 0 0 0 2 1.7l-2.4 1-2 3.4 2.4 1a8 8 0 0 0 2.9-1.7l.4 2.7h3.9l.4-2.7a8 8 0 0 0 2.9-1.7l2.4 1 2-3.4-2-1.5c.1-.5.2-1.1.2-1.7Z" />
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
        <main className="flex-1 px-5 py-[25px] md:px-8 lg:px-[42px]">

          {/* Top Bar */}
          <div className="mb-[18px] flex items-center justify-between">

            <button
              type="button"
              onClick={() => navigate("/jobs")}
              className="flex items-center gap-1 text-[10px] text-[#65717e] transition hover:text-[#145da6]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[14px] w-[14px]"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>

              العودة إلى الوظائف
            </button>

          </div>

          {/* =================================================
              Job Header
          ================================================== */}
          <section className="rounded-[9px] border border-[#e0e5ec] bg-white p-[18px] shadow-[0_3px_12px_rgba(39,57,82,0.04)]">

            <div className="flex flex-col gap-[15px] sm:flex-row sm:items-start sm:justify-between">

              <div className="flex items-start gap-[12px]">

                {/* Company Icon */}
                <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[7px] border border-[#e1e6ed] bg-[#f8fafc]">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2870b6"
                    strokeWidth="1.6"
                    className="h-[23px] w-[23px]"
                  >
                    <rect x="5" y="3" width="14" height="18" rx="2" />
                    <path d="M9 7h6M9 11h2M13 11h2M9 15h2M13 15h2M9 19h6" />
                  </svg>

                </div>

                <div>

                  <h1 className="text-[18px] font-bold text-[#263447]">
                    مهندس برمجيات أول
                  </h1>

                  <p className="mt-[3px] text-[10px] text-[#5e6977]">
                    شركة التقنية المتقدمة (TechCorp)
                  </p>

                  <div className="mt-[7px] flex flex-wrap items-center gap-[10px] text-[8px] text-[#68727f]">

                    <span className="flex items-center gap-1">

                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-[12px] w-[12px]"
                      >
                        <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
                        <circle cx="12" cy="9" r="2.5" />
                      </svg>

                      الرياض، المملكة العربية السعودية

                    </span>

                    <span className="flex items-center gap-1">

                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-[12px] w-[12px]"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>

                      دوام كامل

                    </span>

                  </div>

                </div>
              </div>

              {/* Match */}
              <div className="rounded-full border border-[#e6c47e] bg-[#fff8e8] px-[13px] py-[6px] text-[9px] font-bold text-[#a36d1c]">
                تطابق 87% مع ملفك
              </div>

            </div>

            {/* Tags */}
            <div className="mt-[14px] flex flex-wrap gap-[6px]">

              <span className="rounded-full bg-[#e8eef8] px-[8px] py-[4px] text-[8px] text-[#496887]">
                React
              </span>

              <span className="rounded-full bg-[#e8eef8] px-[8px] py-[4px] text-[8px] text-[#496887]">
                Node.js
              </span>

              <span className="rounded-full bg-[#e8eef8] px-[8px] py-[4px] text-[8px] text-[#496887]">
                TypeScript
              </span>

            </div>

          </section>

          {/* =================================================
              Layout
          ================================================== */}
          <section className="mt-[15px] grid grid-cols-1 gap-[15px] xl:grid-cols-[1fr_220px]">

            {/* =================================================
                Job Description
            ================================================== */}
            <div className="space-y-[15px]">

              {/* Description */}
              <section className="rounded-[9px] border border-[#e0e5ec] bg-white p-[18px] shadow-[0_3px_12px_rgba(39,57,82,0.04)]">

                <h2 className="text-[14px] font-bold text-[#263447]">
                  الوصف الوظيفي
                </h2>

                <p className="mt-[10px] text-[9px] leading-6 text-[#697482]">
                  نحن نبحث عن مهندس برمجيات أول للانضمام إلى فريقنا
                  والمساهمة في تصميم وتطوير وصيانة تطبيقات الويب المتقدمة.
                  ستكون مسؤولاً عن تطوير حلول تقنية عالية الجودة والعمل
                  بالتعاون مع الفريق لضمان تقديم منتجات ممتازة.
                </p>

                <h3 className="mt-[13px] text-[10px] font-bold text-[#354052]">
                  المسؤوليات الرئيسية:
                </h3>

                <ul className="mt-[7px] space-y-[5px] text-[8px] leading-5 text-[#68727f]">

                  <li>
                    • تصميم وتطوير تطبيقات الويب المتقدمة.
                  </li>

                  <li>
                    • كتابة كود نظيف وقابل للصيانة والاختبار.
                  </li>

                  <li>
                    • المشاركة في مراجعات الكود (Code Reviews).
                  </li>

                  <li>
                    • تحسين أداء التطبيقات وضمان أمنها واستجابتها.
                  </li>

                  <li>
                    • توجيه وإرشاد المطورين المبتدئين في الفريق.
                  </li>

                </ul>

              </section>

              {/* Requirements */}
              <section className="rounded-[9px] border border-[#e0e5ec] bg-white p-[18px] shadow-[0_3px_12px_rgba(39,57,82,0.04)]">

                <h2 className="text-[14px] font-bold text-[#263447]">
                  متطلبات الوظيفة
                </h2>

                <ul className="mt-[10px] space-y-[6px] text-[8px] leading-5 text-[#68727f]">

                  <li>
                    • خبرة لا تقل عن 5 سنوات في تطوير تطبيقات الويب.
                  </li>

                  <li>
                    • إتقان أحد أطر البرمجة JavaScript / TypeScript.
                  </li>

                  <li>
                    • خبرة عميقة في استخدام React.js و Node.js.
                  </li>

                  <li>
                    • معرفة جيدة بمبادئ البرمجة والتصميم (SOLID principles).
                  </li>

                  <li>
                    • خبرة في التعامل مع قواعد البيانات العلائقية وغير العلائقية.
                  </li>

                  <li>
                    • مهارات ممتازة في التواصل والعمل ضمن فريق.
                  </li>

                </ul>

              </section>

            </div>

            {/* =================================================
                Application Card
            ================================================== */}
            <aside className="h-fit rounded-[9px] border border-[#e0e5ec] bg-white p-[15px] shadow-[0_3px_12px_rgba(39,57,82,0.05)]">

              {/* Tip */}
              <div className="rounded-[6px] border border-[#e7cc91] bg-[#fff9e9] p-[10px]">

                <div className="flex items-start gap-2">

                  <span className="text-[13px] text-[#b57b1d]">
                    ♧
                  </span>

                  <div>

                    <p className="text-[9px] font-bold text-[#8d641e]">
                      نصيحة الذكاء الاصطناعي
                    </p>

                    <p className="mt-[4px] text-[7px] leading-5 text-[#75684e]">
                      لديك تطابق جيد مع متطلبات الوظيفة.
                      تأكد من إبراز خبرتك في React وNode.js
                      في سيرتك الذاتية.
                    </p>

                  </div>

                </div>

              </div>

              {/* Application Title */}
              <h2 className="mt-[14px] text-[15px] font-bold text-[#263447]">
                تقديم طلب التوظيف
              </h2>

              {/* CV */}
              <div className="mt-[13px]">

                <p className="text-[9px] font-bold text-[#596575]">
                  السيرة الذاتية*
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/cv")}
                  className="mt-[7px] flex w-full items-center justify-between rounded-[6px] border border-[#dce2ea] bg-[#f8fafc] px-[10px] py-[9px] text-[8px] text-[#526171] transition hover:bg-[#f0f5fa]"
                >

                  <span>رفع السيرة الذاتية</span>

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-[15px] w-[15px]"
                  >
                    <path d="M12 16V4" />
                    <path d="m7 9 5-5 5 5" />
                    <path d="M5 20h14" />
                  </svg>

                </button>

                {/* Uploaded CV */}
                {cvUploaded && (
                  <div className="mt-[6px] flex items-center justify-between rounded-[5px] border border-[#e0e4ea] bg-white px-[8px] py-[7px]">

                    <div className="flex items-center gap-2">

                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#b14b4b"
                        strokeWidth="1.8"
                        className="h-[15px] w-[15px]"
                      >
                        <path d="M6 2h9l4 4v16H6z" />
                        <path d="M14 2v5h5" />
                        <path d="M9 13h6M9 16h5" />
                      </svg>

                      <div>

                        <p className="text-[7px] font-semibold text-[#596575]">
                          Ahmed_Resume_2023.pdf
                        </p>

                        <p className="text-[6px] text-[#8b949e]">
                          1.2 MB
                        </p>

                      </div>

                    </div>

                    {/* Delete CV */}
                    <button
                      type="button"
                      onClick={() => {
                        setCvUploaded(false);
                        setError("");
                      }}
                      className="text-[10px] text-[#7a858f] transition hover:text-[#b14b4b]"
                      aria-label="حذف السيرة الذاتية"
                    >
                      ×
                    </button>

                  </div>
                )}

              </div>

              {/* Cover Letter */}
              <div className="mt-[12px]">

                <p className="text-[9px] font-bold text-[#596575]">
                  خطاب التغطية (اختياري)
                </p>

                <textarea
                  className="mt-[7px] h-[72px] w-full resize-none rounded-[6px] border border-[#dce2ea] bg-white p-[8px] text-[8px] text-[#596575] outline-none placeholder:text-[#a2aab3] focus:border-[#2870b6]"
                  placeholder="يمكنك كتابة خطاب التغطية هنا..."
                />

              </div>

              {/* AI Package */}
              <button
                type="button"
                onClick={() => navigate("/cv-analysis-package")}
                className="mt-[12px] flex w-full items-center justify-between rounded-[6px] border border-[#cfdced] bg-[#edf4ff] px-[10px] py-[9px] text-right transition hover:bg-[#e4efff]"
              >

                <div className="flex items-start gap-2">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2869a9"
                    strokeWidth="1.8"
                    className="mt-[1px] h-[16px] w-[16px]"
                  >
                    <circle cx="12" cy="12" r="8" />
                    <path d="M12 8v4l2.5 2" />
                  </svg>

                  <div>

                    <p className="text-[8px] font-bold text-[#2869a9]">
                      حلّل سيرتك الذاتية قبل التقديم
                    </p>

                    <p className="mt-[3px] text-[7px] leading-4 text-[#65788f]">
                      احصل على تحليل ذكي وتحسينات تساعدك على زيادة فرص القبول.
                    </p>

                  </div>

                </div>

                <span className="text-[13px] text-[#2869a9]">
                  →
                </span>

              </button>

              {/* Agreement */}
              <div className="mt-[10px] rounded-[6px] bg-[#eaf2fd] px-[9px] py-[8px] text-[7px] leading-4 text-[#63758a]">
                سيتم إرسال طلب التوظيف بعد الضغط على زر الإرسال.
                أنت مسؤول عن صحة البيانات والمعلومات المقدمة.
              </div>

              {/* Error Message */}
              {error && (
                <p className="mt-[8px] rounded-[5px] border border-[#f0caca] bg-[#fff3f3] px-[8px] py-[7px] text-center text-[8px] font-semibold text-[#b14b4b]">
                  {error}
                </p>
              )}

              {/* Submit */}
              <button
                type="button"
                onClick={() => {
                  if (!cvUploaded) {
                    setError("يرجى رفع السيرة الذاتية قبل إرسال الطلب.");
                    return;
                  }

                  setError("");
                  navigate("/application-success");
                }}
                className="mt-[10px] flex h-[38px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#0969bd] text-[10px] font-bold text-white shadow-[0_3px_8px_rgba(9,105,189,0.18)] transition hover:bg-[#075ca7]"
              >

                <span>
                  إرسال الطلب
                </span>

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.8"
                  className="h-[15px] w-[15px]"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>

              </button>

            </aside>

          </section>

        </main>
      </div>
    </div>
  );
}

export default ApplicationVerification;