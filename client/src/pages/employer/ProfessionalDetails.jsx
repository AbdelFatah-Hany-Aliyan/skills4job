import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from"../../components/Header";
import Footer from "../../components/Footer";

function ProfessionalDetails() {
  const navigate = useNavigate();

  const [description, setDescription] = useState("");
  const [specialization, setSpecialization] = useState("");

  const [benefits, setBenefits] = useState({
    fullTime: true,
    remote: true,
    flexible: false,
    annual: false,
  });

  const [website, setWebsite] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [twitter, setTwitter] = useState("");

  const toggleBenefit = (key) => {
    setBenefits((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleNext = (e) => {
    e.preventDefault();
    navigate("/company-verification");
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f7f8fc] font-sans text-[#263447]"
    >
      {/* =========================
          Header
      ========================== */}
      <Header />

      {/* =========================
          الصفحة
      ========================== */}
      <main className="px-4 py-8 md:px-8 lg:px-10">
        <section className="mx-auto flex min-h-[650px] max-w-[1120px] overflow-hidden rounded-[14px] bg-white shadow-[0_5px_25px_rgba(35,55,80,0.08)]">

          {/* =====================================================
              المحتوى الرئيسي - الجهة اليسرى
          ====================================================== */}
          <div className="order-2 flex flex-1 flex-col bg-[#faf9ff] px-6 py-8 md:px-10 lg:px-12">

            {/* العنوان */}
            <div className="mx-auto w-full max-w-[720px]">

              <h1 className="text-center text-[20px] font-bold text-[#27384a]">
                أكمل إعداد ملفك الشخصي
              </h1>

              <p className="mt-2 text-center text-[11px] text-[#7b8490]">
                الخطوة 2 من 3 - التفاصيل المهنية
              </p>

              {/* =========================
                  Progress
              ========================== */}
              <div className="relative mx-auto mt-7 max-w-[600px]">

                {/* الخط */}
                <div className="absolute right-[10%] left-[10%] top-[11px] h-[2px] bg-[#dfe6f1]" />

                {/* الخط المتقدم */}
                <div className="absolute right-[10%] top-[11px] h-[2px] w-[50%] bg-[#1765b5]" />

                <div className="relative grid grid-cols-3">

                  {/* الخطوة 1 - اليمين */}
                  <div className="flex flex-col items-center">
                    <div className="z-10 flex h-[23px] w-[23px] items-center justify-center rounded-full bg-[#1265b8] text-[10px] font-bold text-white">
                      1
                    </div>

                    <span className="mt-2 text-[10px] text-[#687383]">
                      معلومات الشركة
                    </span>
                  </div>

                  {/* الخطوة 2 - الوسط */}
                  <div className="flex flex-col items-center">
                    <div className="z-10 flex h-[23px] w-[23px] items-center justify-center rounded-full bg-[#1265b8] text-[10px] font-bold text-white">
                      2
                    </div>

                    <span className="mt-2 text-[10px] font-semibold text-[#1765b5]">
                      تفاصيل مهنية
                    </span>
                  </div>

                  {/* الخطوة 3 - اليسار */}
                  <div className="flex flex-col items-center">
                    <div className="z-10 flex h-[23px] w-[23px] items-center justify-center rounded-full bg-[#e5eaf2] text-[10px] font-semibold text-[#647083]">
                      3
                    </div>

                    <span className="mt-2 text-[10px] text-[#687383]">
                      التحقق
                    </span>
                  </div>

                </div>
              </div>
            </div>

            {/* =====================================================
                بطاقة التفاصيل المهنية
            ====================================================== */}
            <form
              onSubmit={handleNext}
              className="mx-auto mt-7 w-full max-w-[720px] rounded-[9px] border border-[#e8eaf0] bg-white px-6 py-5 shadow-[0_3px_12px_rgba(35,55,80,0.05)]"
            >

              {/* =========================
                  وصف الشركة
              ========================== */}
              <div>
                <label className="mb-2 block text-right text-[11px] font-semibold text-[#343d48]">
                  وصف الشركة
                </label>

                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="اكتب نبذة تعريفية عن نشاط الشركة وخبراتها..."
                  className="h-[105px] w-full resize-none rounded-[7px] border border-[#dce1e9] bg-[#fbfbfd] px-4 py-3 text-right text-[11px] text-[#374151] outline-none transition placeholder:text-[#a0a7b0] focus:border-[#2768b5] focus:ring-2 focus:ring-[#2768b5]/10"
                />

                <p className="mt-2 text-right text-[9px] text-[#8a929d]">
                  يرجى كتابة وصف مختصر يوضح نشاط الشركة وخبرتها (50 إلى 500 كلمة).
                </p>
              </div>

              {/* =========================
                  تخصصات الشركة
              ========================== */}
              <div className="mt-5">

                <label className="mb-2 block text-right text-[11px] font-semibold text-[#343d48]">
                  تخصصات الشركة
                </label>

                <div className="relative">

                  <input
                    type="text"
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    placeholder="أضف تخصصاً (مثلاً: تطوير البرمجيات، التسويق)"
                    className="h-[39px] w-full rounded-[7px] border border-[#dce1e9] bg-[#fbfbfd] px-4 pl-10 text-right text-[11px] outline-none transition placeholder:text-[#a0a7b0] focus:border-[#2768b5]"
                  />

                  <button
                    type="button"
                    className="absolute left-3 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-[#9ca5b1] text-[13px] text-[#6d7682]"
                  >
                    +
                  </button>

                </div>

                {/* Tags */}
                <div className="mt-2 flex flex-wrap justify-start gap-2">

                  <span className="rounded-full bg-[#dce8fa] px-3 py-1 text-[9px] text-[#41689b]">
                    تقنية المعلومات
                    <button type="button" className="mr-1">
                      ×
                    </button>
                  </span>

                  <span className="rounded-full bg-[#dce8fa] px-3 py-1 text-[9px] text-[#41689b]">
                    الذكاء الاصطناعي
                    <button type="button" className="mr-1">
                      ×
                    </button>
                  </span>

                </div>
              </div>

              {/* =========================
                  المميزات والفوائد
              ========================== */}
              <div className="mt-6">

                <h2 className="mb-3 text-right text-[11px] font-semibold text-[#343d48]">
                  المميزات والفوائد
                </h2>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                  {/* دوام كامل */}
                  <label className="flex h-[36px] cursor-pointer items-center justify-between rounded-[6px] border border-[#e0e4eb] bg-[#fbfbfd] px-3">

                    <span className="text-[10px] text-[#59636f]">
                      دوام كامل
                    </span>

                    <input
                      type="checkbox"
                      checked={benefits.fullTime}
                      onChange={() => toggleBenefit("fullTime")}
                      className="h-[15px] w-[15px] accent-[#1768bd]"
                    />

                  </label>

                  {/* العمل عن بعد */}
                  <label className="flex h-[36px] cursor-pointer items-center justify-between rounded-[6px] border border-[#e0e4eb] bg-[#fbfbfd] px-3">

                    <span className="text-[10px] text-[#59636f]">
                      العمل عن بعد (مرونة)
                    </span>

                    <input
                      type="checkbox"
                      checked={benefits.remote}
                      onChange={() => toggleBenefit("remote")}
                      className="h-[15px] w-[15px] accent-[#1768bd]"
                    />

                  </label>

                  {/* ساعات عمل مرنة */}
                  <label className="flex h-[36px] cursor-pointer items-center justify-between rounded-[6px] border border-[#e0e4eb] bg-[#fbfbfd] px-3">

                    <span className="text-[10px] text-[#59636f]">
                      ساعات عمل مرنة
                    </span>

                    <input
                      type="checkbox"
                      checked={benefits.flexible}
                      onChange={() => toggleBenefit("flexible")}
                      className="h-[15px] w-[15px] accent-[#1768bd]"
                    />

                  </label>

                  {/* مكافآت سنوية */}
                  <label className="flex h-[36px] cursor-pointer items-center justify-between rounded-[6px] border border-[#e0e4eb] bg-[#fbfbfd] px-3">

                    <span className="text-[10px] text-[#59636f]">
                      مكافآت أداء سنوية
                    </span>

                    <input
                      type="checkbox"
                      checked={benefits.annual}
                      onChange={() => toggleBenefit("annual")}
                      className="h-[15px] w-[15px] accent-[#1768bd]"
                    />

                  </label>

                </div>
              </div>

              {/* =========================
                  روابط التواصل والموقع
              ========================== */}
              <div className="mt-6">

                <h2 className="mb-3 text-right text-[11px] font-semibold text-[#343d48]">
                  روابط التواصل الاجتماعي والموقع
                </h2>

                <div className="space-y-2">

                  {/* الموقع */}
                  <div className="relative">

                    <input
                      type="url"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://www.example.com"
                      dir="ltr"
                      className="h-[37px] w-full rounded-[6px] border border-[#dce1e9] bg-[#fbfbfd] px-3 pl-10 text-left text-[10px] text-[#4d5967] outline-none focus:border-[#2768b5]"
                    />

                    <span className="absolute left-2 top-1/2 flex h-[25px] w-[25px] -translate-y-1/2 items-center justify-center rounded-[4px] bg-[#e9edf3] text-[#68727f]">
                      🌐
                    </span>

                  </div>

                  {/* LinkedIn */}
                  <div className="relative">

                    <input
                      type="url"
                      value={linkedin}
                      onChange={(e) => setLinkedin(e.target.value)}
                      placeholder="https://linkedin.com/company/..."
                      dir="ltr"
                      className="h-[37px] w-full rounded-[6px] border border-[#dce1e9] bg-[#fbfbfd] px-3 pl-10 text-left text-[10px] text-[#4d5967] outline-none focus:border-[#2768b5]"
                    />

                    <span className="absolute left-2 top-1/2 flex h-[25px] w-[25px] -translate-y-1/2 items-center justify-center rounded-[4px] bg-[#1768bd] text-[11px] font-bold text-white">
                      in
                    </span>

                  </div>

                  {/* X */}
                  <div className="relative">

                    <input
                      type="url"
                      value={twitter}
                      onChange={(e) => setTwitter(e.target.value)}
                      placeholder="https://x.com/..."
                      dir="ltr"
                      className="h-[37px] w-full rounded-[6px] border border-[#dce1e9] bg-[#fbfbfd] px-3 pl-10 text-left text-[10px] text-[#4d5967] outline-none focus:border-[#2768b5]"
                    />

                    <span className="absolute left-2 top-1/2 flex h-[25px] w-[25px] -translate-y-1/2 items-center justify-center rounded-[4px] bg-black text-[11px] font-bold text-white">
                      X
                    </span>

                  </div>

                </div>
              </div>

              {/* =========================
                  الأزرار
              ========================== */}
              <div className="mt-5 flex items-center justify-between gap-4">

                {/* المتابعة */}
                <button
                  type="submit"
                  className="flex h-[38px] items-center gap-2 rounded-[6px] bg-[#1768bd] px-5 text-[10px] font-semibold text-white shadow-sm transition hover:bg-[#12599f]"
                >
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

                  المتابعة للخطوة التالية
                </button>

                {/* رجوع */}
                <button
                  type="button"
                  onClick={() => navigate("/company-info")}
                  className="flex h-[38px] items-center gap-2 rounded-[6px] bg-[#e8edf5] px-5 text-[10px] font-medium text-[#53606f] transition hover:bg-[#dde4ef]"
                >
                  رجوع

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-4 w-4"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>

                </button>

              </div>
            </form>
          </div>

          {/* =====================================================
              القائمة الجانبية - الجهة اليمنى
          ====================================================== */}
          <aside className="order-1 hidden w-[220px] shrink-0 flex-col bg-[#eaf0ff] px-4 py-8 md:flex">

            {/* بيانات الشركة */}
            <div className="text-center">

              {/* صورة الحساب */}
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

            {/* =========================
                روابط الخطوات
            ========================== */}
            <nav className="mt-8 space-y-2">

              {/* المعلومات الأساسية */}
              <button
                type="button"
                onClick={() => navigate("/company-info")}
                className="flex w-full items-center justify-between rounded-[6px] px-3 py-2.5 text-[11px] text-[#667384] transition hover:bg-white/60"
              >
                <span>المعلومات الأساسية</span>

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

              {/* التفاصيل المهنية - Active */}
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-[6px] bg-[#1265b8] px-3 py-2.5 text-[11px] font-semibold text-white shadow-sm"
              >
                <span>التفاصيل المهنية</span>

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

              {/* التحقق والمراجعة */}
              <button
                type="button"
                onClick={() => navigate("/company-verification")}
                className="flex w-full items-center justify-between rounded-[6px] px-3 py-2.5 text-[11px] text-[#667384] transition hover:bg-white/60"
              >
                <span>التحقق والمراجعة</span>

                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M12 3 20 6v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3Z" />
                  <path d="m8.5 12 2.2 2.2 4.8-5" />
                </svg>
              </button>

            </nav>

            {/* =========================
                أسفل القائمة
            ========================== */}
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

      {/* =========================
          Footer
      ========================== */}
      <Footer />
    </div>
  );
}

export default ProfessionalDetails;