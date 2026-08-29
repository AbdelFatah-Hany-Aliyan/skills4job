import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from"../../components/Header";

import Footer from "../../components/Footer";

function CompanyInfo() {
  const navigate = useNavigate();

  const [companyName, setCompanyName] = useState("");
  const [sector, setSector] = useState("");
  const [companySize, setCompanySize] = useState("");
  const [city, setCity] = useState("");

  const handleNext = (e) => {
    e.preventDefault();

    navigate("/professional-details");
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
        <section
          className="
            mx-auto
            flex
            min-h-[650px]
            max-w-[1120px]
            overflow-hidden
            rounded-[14px]
            bg-white
            shadow-[0_5px_25px_rgba(35,55,80,0.08)]
          "
        >
          {/* =====================================================
              القائمة الجانبية
              مهم: وضعنا الـ Aside أولاً حتى يظهر على اليمين
              مع dir="rtl"
          ====================================================== */}
          <aside
            className="
              order-1
              hidden
              w-[220px]
              shrink-0
              flex-col
              bg-[#eaf0ff]
              px-4
              py-8
              md:flex
            "
          >
            {/* معلومات الشركة */}
            <div className="text-center">
              {/* صورة الحساب */}
              <div
                className="
                  mx-auto
                  flex
                  h-[58px]
                  w-[58px]
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white
                  bg-white
                  shadow-sm
                "
              >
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
                روابط خطوات الملف
            ========================== */}
            <nav className="mt-8 space-y-2">
              {/* المعلومات الأساسية - الحالية */}
              <button
                type="button"
                className="
                  flex
                  w-full
                  items-center
                  justify-between
                  rounded-[6px]
                  bg-[#1265b8]
                  px-3
                  py-2.5
                  text-[11px]
                  font-semibold
                  text-white
                "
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

              {/* التفاصيل المهنية */}
              <button
                type="button"
                onClick={() => navigate("/professional-details")}
                className="
                  flex
                  w-full
                  items-center
                  justify-between
                  rounded-[6px]
                  px-3
                  py-2.5
                  text-[11px]
                  text-[#667384]
                  transition
                  hover:bg-white/60
                "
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
                onClick={() => navigate("/verify-email")}
                className="
                  flex
                  w-full
                  items-center
                  justify-between
                  rounded-[6px]
                  px-3
                  py-2.5
                  text-[11px]
                  text-[#667384]
                  transition
                  hover:bg-white/60
                "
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
                className="
                  flex
                  h-[38px]
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-[6px]
                  bg-[#1265b8]
                  text-[11px]
                  font-semibold
                  text-white
                  shadow-sm
                  transition
                  hover:bg-[#0d579f]
                "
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
                className="
                  mt-4
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  text-[11px]
                  text-[#596777]
                  transition
                  hover:text-[#174f88]
                "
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
              المحتوى الرئيسي
              أصبح يسار القائمة الجانبية
          ====================================================== */}
          <div
            className="
              order-2
              flex
              min-w-0
              flex-1
              flex-col
              bg-[#faf9ff]
              px-5
              py-8
              md:px-10
              lg:px-12
            "
          >
            {/* =========================
                العنوان والخطوات
            ========================== */}
            <div className="mx-auto w-full max-w-[720px]">
              <h1 className="text-center text-[20px] font-bold text-[#27384a]">
                أكمل إعداد ملفك الشخصي
              </h1>

              <p className="mt-2 text-center text-[11px] text-[#7b8490]">
                الخطوة 1 من 3 - المعلومات الأساسية
              </p>

              {/* Progress */}
              <div className="relative mx-auto mt-7 flex max-w-[600px] items-start justify-between">
                {/* الخط */}
                <div
                  className="
                    absolute
                    right-[10%]
                    left-[10%]
                    top-[11px]
                    h-[2px]
                    bg-[#dfe6f1]
                  "
                />

                {/* الخط المتقدم */}
                <div
                  className="
                    absolute
                    right-[10%]
                    top-[11px]
                    h-[2px]
                    w-0
                    bg-[#1765b5]
                  "
                />

                {/* الخطوة 1 */}
                <div className="relative z-10 flex flex-col items-center">
                  <div
                    className="
                      flex
                      h-[23px]
                      w-[23px]
                      items-center
                      justify-center
                      rounded-full
                      bg-[#1265b8]
                      text-[10px]
                      font-bold
                      text-white
                    "
                  >
                    1
                  </div>

                  <span className="mt-2 text-[10px] font-semibold text-[#1765b5]">
                    معلومات الشركة
                  </span>
                </div>

                {/* الخطوة 2 */}
                <div className="relative z-10 flex flex-col items-center">
                  <div
                    className="
                      flex
                      h-[23px]
                      w-[23px]
                      items-center
                      justify-center
                      rounded-full
                      bg-[#e5eaf2]
                      text-[10px]
                      font-semibold
                      text-[#647083]
                    "
                  >
                    2
                  </div>

                  <span className="mt-2 text-[10px] text-[#687383]">
                    تفاصيل مهنية
                  </span>
                </div>

                {/* الخطوة 3 */}
                <div className="relative z-10 flex flex-col items-center">
                  <div
                    className="
                      flex
                      h-[23px]
                      w-[23px]
                      items-center
                      justify-center
                      rounded-full
                      bg-[#e5eaf2]
                      text-[10px]
                      font-semibold
                      text-[#647083]
                    "
                  >
                    3
                  </div>

                  <span className="mt-2 text-[10px] text-[#687383]">
                    التحقق
                  </span>
                </div>
              </div>
            </div>

            {/* =========================
                بطاقة معلومات الشركة
            ========================== */}
            <div
              className="
                mx-auto
                mt-7
                w-full
                max-w-[720px]
                rounded-[9px]
                border
                border-[#e8eaf0]
                bg-white
                shadow-[0_3px_12px_rgba(35,55,80,0.05)]
              "
            >
              {/* عنوان البطاقة */}
              <div className="border-b border-[#edf0f4] px-6 py-4">
                <h2 className="text-right text-[18px] font-bold text-[#27384a]">
                  معلومات الشركة الأساسية
                </h2>
              </div>

              {/* النموذج */}
              <form
                onSubmit={handleNext}
                className="px-6 py-5"
              >
                {/* =========================
                    اسم الشركة
                ========================== */}
                <div>
                  <label
                    htmlFor="company-name"
                    className="
                      mb-2
                      block
                      text-right
                      text-[11px]
                      font-semibold
                      text-[#384454]
                    "
                  >
                    اسم الشركة
                    <span className="mr-1 text-red-500">
                      *
                    </span>
                  </label>

                  <input
                    id="company-name"
                    type="text"
                    value={companyName}
                    onChange={(e) =>
                      setCompanyName(e.target.value)
                    }
                    placeholder="أدخل اسم الشركة الرسمي"
                    required
                    className="
                      h-[42px]
                      w-full
                      rounded-[7px]
                      border
                      border-[#dce1e8]
                      bg-white
                      px-4
                      text-right
                      text-[12px]
                      text-[#374151]
                      outline-none
                      transition
                      placeholder:text-[#a1a8b2]
                      focus:border-[#2465ad]
                      focus:ring-2
                      focus:ring-[#2465ad]/10
                    "
                  />
                </div>

                {/* =========================
                    مجال العمل + حجم الشركة
                ========================== */}
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* مجال العمل */}
                  <div>
                    <label
                      htmlFor="sector"
                      className="
                        mb-2
                        block
                        text-right
                        text-[11px]
                        font-semibold
                        text-[#384454]
                      "
                    >
                      مجال العمل
                      <span className="mr-1 text-red-500">
                        *
                      </span>
                    </label>

                    <div className="relative">
                      <select
                        id="sector"
                        value={sector}
                        onChange={(e) =>
                          setSector(e.target.value)
                        }
                        required
                        className="
                          h-[42px]
                          w-full
                          appearance-none
                          rounded-[7px]
                          border
                          border-[#dce1e8]
                          bg-white
                          px-4
                          text-right
                          text-[12px]
                          text-[#6e7784]
                          outline-none
                          transition
                          focus:border-[#2465ad]
                          focus:ring-2
                          focus:ring-[#2465ad]/10
                        "
                      >
                        <option value="">
                          مثال: تقنية المعلومات
                        </option>

                        <option value="technology">
                          تقنية المعلومات
                        </option>

                        <option value="education">
                          التعليم
                        </option>

                        <option value="health">
                          الصحة
                        </option>

                        <option value="finance">
                          المالية
                        </option>

                        <option value="marketing">
                          التسويق
                        </option>

                        <option value="engineering">
                          الهندسة
                        </option>

                        <option value="other">
                          أخرى
                        </option>
                      </select>

                      <svg
                        className="
                          pointer-events-none
                          absolute
                          left-3
                          top-1/2
                          h-4
                          w-4
                          -translate-y-1/2
                          text-[#7b8794]
                        "
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </div>
                  </div>

                  {/* حجم الشركة */}
                  <div>
                    <label
                      htmlFor="company-size"
                      className="
                        mb-2
                        block
                        text-right
                        text-[11px]
                        font-semibold
                        text-[#384454]
                      "
                    >
                      حجم الشركة
                      <span className="mr-1 text-red-500">
                        *
                      </span>
                    </label>

                    <div className="relative">
                      <select
                        id="company-size"
                        value={companySize}
                        onChange={(e) =>
                          setCompanySize(e.target.value)
                        }
                        required
                        className="
                          h-[42px]
                          w-full
                          appearance-none
                          rounded-[7px]
                          border
                          border-[#dce1e8]
                          bg-white
                          px-4
                          text-right
                          text-[12px]
                          text-[#6e7784]
                          outline-none
                          transition
                          focus:border-[#2465ad]
                          focus:ring-2
                          focus:ring-[#2465ad]/10
                        "
                      >
                        <option value="">
                          اختر حجم الشركة
                        </option>

                        <option value="1-10">
                          1 - 10 موظفين
                        </option>

                        <option value="11-50">
                          11 - 50 موظف
                        </option>

                        <option value="51-200">
                          51 - 200 موظف
                        </option>

                        <option value="201-500">
                          201 - 500 موظف
                        </option>

                        <option value="500+">
                          أكثر من 500 موظف
                        </option>
                      </select>

                      <svg
                        className="
                          pointer-events-none
                          absolute
                          left-3
                          top-1/2
                          h-4
                          w-4
                          -translate-y-1/2
                          text-[#7b8794]
                        "
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* =========================
                    موقع الشركة
                ========================== */}
                <div className="mt-5">
                  <label
                    htmlFor="city"
                    className="
                      mb-2
                      block
                      text-right
                      text-[11px]
                      font-semibold
                      text-[#384454]
                    "
                  >
                    موقع الشركة
                    <span className="mr-1 text-red-500">
                      *
                    </span>
                  </label>

                  <div className="relative">
                    <input
                      id="city"
                      type="text"
                      value={city}
                      onChange={(e) =>
                        setCity(e.target.value)
                      }
                      placeholder="المدينة، الدولة"
                      required
                      className="
                        h-[42px]
                        w-full
                        rounded-[7px]
                        border
                        border-[#dce1e8]
                        bg-white
                        px-4
                        pl-10
                        text-right
                        text-[12px]
                        text-[#374151]
                        outline-none
                        transition
                        placeholder:text-[#a1a8b2]
                        focus:border-[#2465ad]
                        focus:ring-2
                        focus:ring-[#2465ad]/10
                      "
                    />

                    {/* أيقونة الموقع */}
                    <svg
                      className="
                        absolute
                        left-3
                        top-1/2
                        h-4
                        w-4
                        -translate-y-1/2
                        text-[#8993a1]
                      "
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                      <circle
                        cx="12"
                        cy="10"
                        r="2.5"
                      />
                    </svg>
                  </div>
                </div>

                {/* =========================
                    الأزرار
                ========================== */}
                <div
                  className="
                    mt-7
                    flex
                    items-center
                    justify-between
                    gap-4
                  "
                >
                  {/* التالي */}
                  <button
                    type="submit"
                    className="
                      h-[40px]
                      rounded-[7px]
                      bg-[#1265b8]
                      px-7
                      text-[12px]
                      font-semibold
                      text-white
                      shadow-[0_4px_10px_rgba(18,101,184,0.18)]
                      transition
                      hover:bg-[#0d579f]
                    "
                  >
                    المتابعة للخطوة التالية
                    <span className="mr-2">
                      ←
                    </span>
                  </button>

                  {/* رجوع */}
                  <button
                    type="button"
                    onClick={() => navigate("/welcome")}
                    className="
                      h-[40px]
                      rounded-[7px]
                      bg-[#e8eef9]
                      px-7
                      text-[12px]
                      font-medium
                      text-[#526b89]
                      transition
                      hover:bg-[#dde6f5]
                    "
                  >
                    رجوع
                    <span className="mr-2">
                      →
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* =========================
          Footer
      ========================== */}
      <Footer />
    </div>
  );
}

export default CompanyInfo;