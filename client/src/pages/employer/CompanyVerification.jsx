import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";

import Footer from "../../components/Footer";

function CompanyVerification() {
  const navigate = useNavigate();

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f7f8fc] font-sans text-[#263447]"
    >
      {/* Header */}
      <Header />

      {/* المحتوى الرئيسي */}
      <main className="px-4 py-8 md:px-8 lg:px-10">
        <section
          className="mx-auto flex min-h-[700px] max-w-[1120px] flex-row-reverse overflow-hidden rounded-[14px] bg-white shadow-[0_5px_25px_rgba(35,55,80,0.08)]"
        >

          {/* =====================================================
              المحتوى الرئيسي - اليسار
          ====================================================== */}
          <div className="flex min-w-0 flex-1 flex-col bg-[#faf9ff] px-5 py-7 md:px-8 lg:px-10">

            {/* العنوان */}
            <div className="mx-auto w-full max-w-[720px]">

              <h1 className="text-center text-[20px] font-bold text-[#27384a]">
                أكمل إعداد ملفك الشخصي
              </h1>

              <p className="mt-2 text-center text-[11px] text-[#7b8490]">
                الخطوة 3 من 3 - التحقق والمراجعة
              </p>

              {/* Stepper */}
              <div className="relative mx-auto mt-7 max-w-[600px]">

                <div className="absolute left-[10%] right-[10%] top-[11px] h-[2px] bg-[#dfe6f1]" />

                <div className="absolute left-[10%] right-[10%] top-[11px] h-[2px] bg-[#1765b5]" />

                {/* ltr فقط لترتيب الخطوات بصريًا:
                    3 يسار - 2 وسط - 1 يمين */}
                <div
                  dir="ltr"
                  className="relative grid grid-cols-3"
                >

                  {/* الخطوة 3 */}
                  <div className="flex flex-col items-center">

                    <div className="z-10 flex h-[23px] w-[23px] items-center justify-center rounded-full bg-[#1265b8] text-[10px] font-bold text-white">
                      3
                    </div>

                    <span
                      dir="rtl"
                      className="mt-2 text-[10px] font-semibold text-[#1765b5]"
                    >
                      التحقق
                    </span>

                  </div>

                  {/* الخطوة 2 */}
                  <div className="flex flex-col items-center">

                    <div className="z-10 flex h-[23px] w-[23px] items-center justify-center rounded-full bg-[#1765b5] text-[10px] font-bold text-white">
                      2
                    </div>

                    <span
                      dir="rtl"
                      className="mt-2 text-[10px] text-[#687383]"
                    >
                      تفاصيل مهنية
                    </span>

                  </div>

                  {/* الخطوة 1 */}
                  <div className="flex flex-col items-center">

                    <div className="z-10 flex h-[23px] w-[23px] items-center justify-center rounded-full bg-[#1765b5] text-[10px] font-bold text-white">
                      1
                    </div>

                    <span
                      dir="rtl"
                      className="mt-2 text-[10px] text-[#687383]"
                    >
                      معلومات الشركة
                    </span>

                  </div>

                </div>
              </div>
            </div>

            {/* =====================================================
                بطاقة المراجعة
            ====================================================== */}
            <div className="mx-auto mt-7 w-full max-w-[720px] rounded-[9px] border border-[#e4e8ef] bg-white p-5 shadow-[0_3px_12px_rgba(35,55,80,0.05)] md:p-6">

              {/* العنوان */}
              <div className="border-b border-[#edf0f4] pb-4">

                <h2 className="text-right text-[19px] font-bold text-[#28609b]">
                  مراجعة وتأكيد ملف الشركة
                </h2>

                <p className="mt-2 text-right text-[10px] text-[#7b8490]">
                  يرجى مراجعة البيانات المدخلة قبل إتمام التسجيل.
                </p>

              </div>

              {/* =====================================================
                  المعلومات الأساسية
              ====================================================== */}
              <section className="mt-5">

                <div className="mb-2 flex items-center justify-between">

                  <h3 className="flex items-center gap-2 text-[12px] font-bold text-[#303b48]">

                    <svg
                      className="h-4 w-4 text-[#1768bd]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <rect x="4" y="4" width="16" height="16" rx="2" />
                      <path d="M8 9h8M8 13h5M8 17h8" />
                    </svg>

                    المعلومات الأساسية

                  </h3>

                  <button
                    type="button"
                    onClick={() => navigate("/company-info")}
                    className="flex items-center gap-1 rounded-[5px] bg-[#edf4ff] px-3 py-1 text-[9px] font-semibold text-[#1765b5]"
                  >
                    تعديل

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

                <div className="rounded-[7px] border border-[#e4e8ef] bg-[#fafaff] px-5 py-4">

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div>
                      <p className="text-[9px] text-[#8b939e]">
                        اسم الشركة
                      </p>

                      <p className="mt-1 text-[11px] font-semibold text-[#374151]">
                        شركة التقنية الحديثة
                      </p>
                    </div>

                    <div>
                      <p className="text-[9px] text-[#8b939e]">
                        مجال العمل
                      </p>

                      <p className="mt-1 text-[11px] font-semibold text-[#374151]">
                        تقنية المعلومات
                      </p>
                    </div>

                    <div>
                      <p className="text-[9px] text-[#8b939e]">
                        حجم الشركة
                      </p>

                      <p className="mt-1 text-[11px] font-semibold text-[#374151]">
                        11 - 50 موظف
                      </p>
                    </div>

                    <div>
                      <p className="text-[9px] text-[#8b939e]">
                        الموقع الجغرافي
                      </p>

                      <p className="mt-1 text-[11px] font-semibold text-[#374151]">
                        غزة، فلسطين
                      </p>
                    </div>

                  </div>

                </div>
              </section>

              {/* =====================================================
                  التفاصيل المهنية
              ====================================================== */}
              <section className="mt-5">

                <div className="mb-2 flex items-center justify-between">

                  <h3 className="flex items-center gap-2 text-[12px] font-bold text-[#303b48]">

                    <svg
                      className="h-4 w-4 text-[#1768bd]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 8v8M8 12h8" />
                    </svg>

                    التفاصيل المهنية

                  </h3>

                  <button
                    type="button"
                    onClick={() => navigate("/professional-details")}
                    className="flex items-center gap-1 rounded-[5px] bg-[#edf4ff] px-3 py-1 text-[9px] font-semibold text-[#1765b5]"
                  >
                    تعديل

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

                <div className="rounded-[7px] border border-[#e4e8ef] bg-[#fafaff] px-5 py-4">

                  <p className="text-[9px] text-[#8b939e]">
                    وصف الشركة
                  </p>

                  <p className="mt-2 text-[10px] leading-5 text-[#4e5966]">
                    شركة تقنية متخصصة في مجال تطوير البرمجيات وحلول
                    الذكاء الاصطناعي، نسعى لتقديم حلول تقنية مبتكرة
                    تساعد المؤسسات والأفراد على تطوير أعمالهم وتحسين
                    الكفاءة.
                  </p>

                  <div className="mt-4">

                    <p className="mb-2 text-[9px] text-[#8b939e]">
                      التخصصات
                    </p>

                    <div className="flex flex-wrap gap-2">

                      <span className="rounded-full bg-[#dce8fa] px-3 py-1 text-[9px] text-[#41689b]">
                        تقنية المعلومات
                      </span>

                      <span className="rounded-full bg-[#dce8fa] px-3 py-1 text-[9px] text-[#41689b]">
                        الذكاء الاصطناعي
                      </span>

                    </div>

                  </div>

                  <div className="mt-4">

                    <p className="mb-2 text-[9px] text-[#8b939e]">
                      المميزات والفوائد
                    </p>

                    <div className="flex flex-wrap gap-2">

                      <span className="rounded-full bg-[#edf4ff] px-3 py-1 text-[9px] text-[#41689b]">
                        دوام كامل
                      </span>

                      <span className="rounded-full bg-[#edf4ff] px-3 py-1 text-[9px] text-[#41689b]">
                        العمل عن بعد
                      </span>

                    </div>

                  </div>

                </div>
              </section>

              {/* =====================================================
                  روابط التواصل
              ====================================================== */}
              <section className="mt-5">

                <div className="mb-2 flex items-center justify-between">

                  <h3 className="flex items-center gap-2 text-[12px] font-bold text-[#303b48]">

                    <svg
                      className="h-4 w-4 text-[#1768bd]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M8 12h8M12 8v8" />
                    </svg>

                    روابط التواصل الاجتماعي

                  </h3>

                  <button
                    type="button"
                    onClick={() => navigate("/professional-details")}
                    className="flex items-center gap-1 rounded-[5px] bg-[#edf4ff] px-3 py-1 text-[9px] font-semibold text-[#1765b5]"
                  >
                    تعديل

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

                <div className="rounded-[7px] border border-[#e4e8ef] bg-[#fafaff] px-5 py-3">

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                    <div className="flex items-center gap-3">

                      <div className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#e5efff] text-[10px] font-bold text-[#1768bd]">
                        in
                      </div>

                      <div>

                        <p className="text-[8px] text-[#9299a3]">
                          LinkedIn
                        </p>

                        <p
                          dir="ltr"
                          className="mt-1 text-[9px] text-[#4b5968]"
                        >
                          /company/moderntech-sa
                        </p>

                      </div>

                    </div>

                    <div className="flex items-center gap-3">

                      <div className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#edf0f4] text-[11px] font-bold text-[#222]">
                        X
                      </div>

                      <div>

                        <p className="text-[8px] text-[#9299a3]">
                          X (Twitter)
                        </p>

                        <p
                          dir="ltr"
                          className="mt-1 text-[9px] text-[#4b5968]"
                        >
                          @moderntech_sa
                        </p>

                      </div>

                    </div>

                  </div>

                </div>
              </section>

              {/* =====================================================
                  الأزرار
              ====================================================== */}
              <div className="mt-5 flex items-center justify-between gap-4">

                {/* تأكيد وإرسال الملف */}
                <button
                  type="button"
                  onClick={() => navigate("/profile-complete")}
                  className="flex h-[39px] items-center gap-2 rounded-[6px] bg-[#1768bd] px-5 text-[10px] font-semibold text-white shadow-[0_4px_10px_rgba(23,104,189,0.18)] transition hover:bg-[#12599f]"
                >
                  تأكيد وإرسال الملف

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-4 w-4"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>

                </button>

                {/* رجوع */}
                <button
                  type="button"
                  onClick={() => navigate("/professional-details")}
                  className="flex h-[39px] items-center gap-2 rounded-[6px] bg-[#e8edf5] px-6 text-[10px] font-medium text-[#53606f] transition hover:bg-[#dde4ef]"
                >
                  رجوع

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-4 w-4"
                  >
                    <path d="M19 12H5" />
                    <path d="m12 19-7-7 7-7" />
                  </svg>

                </button>

              </div>

            </div>
          </div>

          {/* =====================================================
              القائمة الجانبية - اليمين
          ====================================================== */}
          <aside className="hidden w-[220px] shrink-0 flex-col bg-[#eaf0ff] px-4 py-8 md:flex">

            {/* معلومات الشركة */}
            <div className="text-center">

              <div className="mx-auto flex h-[58px] w-[58px] items-center justify-center rounded-full border border-white bg-white shadow-sm">

                <svg
                  className="h-7 w-7 text-[#c8ced8]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="12" cy="8" r="3" />
                  <path d="M5 20c.7-3.2 3-5 7-5s6.3 1.8 7 5" />
                </svg>

              </div>

              <h2 className="mt-3 text-[14px] font-bold text-[#21609d]">
                شركة التقنية الحديثة
              </h2>

              <p className="mt-1 text-[10px] text-[#596777]">
                مسؤول التوظيف
              </p>

            </div>

            {/* روابط الخطوات */}
            <nav className="mt-8 space-y-2">

              {/* المعلومات الأساسية */}
              <button
                type="button"
                onClick={() => navigate("/company-info")}
                className="flex w-full items-center justify-between rounded-[6px] px-3 py-2.5 text-[11px] text-[#667384] transition hover:bg-white/60"
              >
                <span>
                  المعلومات الأساسية
                </span>

                <svg
                  className="h-4 w-4"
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

              </button>

              {/* التفاصيل المهنية */}
              <button
                type="button"
                onClick={() => navigate("/professional-details")}
                className="flex w-full items-center justify-between rounded-[6px] px-3 py-2.5 text-[11px] text-[#667384] transition hover:bg-white/60"
              >
                <span>
                  التفاصيل المهنية
                </span>

                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect
                    x="4"
                    y="6"
                    width="16"
                    height="13"
                    rx="2"
                  />

                  <path d="M9 6V4h6v2" />
                </svg>

              </button>

              {/* التحقق والمراجعة - Active */}
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-[6px] bg-[#1265b8] px-3 py-2.5 text-[11px] font-semibold text-white shadow-sm"
              >
                <span>
                  التحقق والمراجعة
                </span>

                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M5 4h14v16H5z" />
                  <path d="m8 12 2.5 2.5L16 9" />
                </svg>

              </button>

            </nav>

            {/* الجزء السفلي */}
            <div className="mt-auto">

              <div className="mb-5 border-t border-[#cfd8e8]" />

              {/* نشر وظيفة جديدة */}
              <button
                type="button"
                className="flex h-[38px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#1265b8] text-[11px] font-semibold text-white shadow-sm transition hover:bg-[#0d579f]"
              >
                <span className="text-[17px] leading-none">
                  +
                </span>

                نشر وظيفة جديدة
              </button>

              {/* تسجيل الخروج */}
              <button
                type="button"
                onClick={() => navigate("/signin")}
                className="mt-4 flex w-full items-center justify-center gap-2 text-[11px] text-[#596777] transition hover:text-[#174f88]"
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

        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default CompanyVerification;