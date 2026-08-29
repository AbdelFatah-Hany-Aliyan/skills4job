import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from"../../components/Header";

import Footer from "../../components/Footer";

function JobSeekerRegister() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    if (email === "example@company.com") {
      setEmailError(
        "هذا البريد الإلكتروني مسجل مسبقاً، يرجى تسجيل الدخول أو استخدام بريد آخر"
      );
      return;
    }

    setEmailError("");

    // لاحقًا نضع هنا الانتقال للخطوة التالية أو استدعاء API
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f7f8fc] text-[#1f2d3d]"
    >
      {/* Header منفصل */}
      <Header />

      <main className="px-4 py-8 md:px-8 lg:px-12">
        <div className="mx-auto max-w-[1000px]">
          <div className="grid min-h-[745px] overflow-hidden rounded-[18px] bg-white shadow-[0_5px_25px_rgba(0,0,0,0.10)] md:grid-cols-2">

            {/* القسم الأيمن - نموذج التسجيل */}
            <div className="flex items-center justify-center px-6 py-10 md:px-10 lg:px-11">
              <div className="w-full max-w-[390px]">

                <h1 className="mb-2 text-center text-[26px] font-bold text-[#202b3b] md:text-[30px]">
                  إنشاء حساب باحث عن عمل
                </h1>

                <p className="mb-6 text-center text-[13px] text-gray-500">
                  انضم إلينا وابدأ رحلتك نحو وظيفة أحلامك.
                </p>

                <form
                  className="space-y-3"
                  onSubmit={handleRegister}
                >
                  {/* الاسم الأول واسم العائلة */}
                  <div className="grid grid-cols-2 gap-3">

                    {/* الاسم الأول */}
                    <div>
                      <label className="mb-2 block text-[12px] font-medium text-[#3b3b3b]">
                        الاسم الأول{" "}
                        <span className="text-red-500">*</span>
                      </label>

                      <input
                        type="text"
                        placeholder="الاسم الأول"
                        className="h-[40px] w-full rounded-lg border border-[#d9dce5] bg-[#f8f9fc] px-3 text-right text-[12px] outline-none transition placeholder:text-gray-400 focus:border-[#2864b4]"
                      />
                    </div>

                    {/* اسم العائلة */}
                    <div>
                      <label className="mb-2 block text-[12px] font-medium text-[#3b3b3b]">
                        اسم العائلة{" "}
                        <span className="text-red-500">*</span>
                      </label>

                      <input
                        type="text"
                        placeholder="اسم العائلة"
                        className="h-[40px] w-full rounded-lg border border-[#d9dce5] bg-[#f8f9fc] px-3 text-right text-[12px] outline-none transition placeholder:text-gray-400 focus:border-[#2864b4]"
                      />
                    </div>
                  </div>

                  {/* البريد الإلكتروني */}
                  <div>
                    <label className="mb-2 block text-[12px] font-medium text-[#3b3b3b]">
                      البريد الإلكتروني{" "}
                      <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setEmailError("");
                      }}
                      placeholder="example@company.com"
                      className={`h-[40px] w-full rounded-lg border bg-[#f8f9fc] px-3 text-right text-[12px] outline-none transition placeholder:text-gray-400 ${
                        emailError
                          ? "border-red-400 focus:border-red-500"
                          : "border-[#d9dce5] focus:border-[#2864b4]"
                      }`}
                    />

                    {emailError && (
                      <p className="mt-2 text-right text-[11px] font-medium text-red-500">
                        {emailError}
                      </p>
                    )}
                  </div>

                  {/* كلمة المرور وتأكيدها */}
                  <div className="grid grid-cols-2 gap-3">

                    {/* كلمة المرور */}
                    <div>
                      <label className="mb-2 block text-[12px] font-medium text-[#3b3b3b]">
                        كلمة المرور{" "}
                        <span className="text-red-500">*</span>
                      </label>

                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="........"
                          className="h-[40px] w-full rounded-lg border border-[#d9dce5] bg-[#f8f9fc] px-10 text-right text-[12px] outline-none focus:border-[#2864b4]"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setShowPassword(!showPassword)
                          }
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-[17px] text-gray-500"
                        >
                          {showPassword ? "◉" : "⊙"}
                        </button>
                      </div>
                    </div>

                    {/* تأكيد كلمة المرور */}
                    <div>
                      <label className="mb-2 block text-[12px] font-medium text-[#3b3b3b]">
                        تأكيد كلمة المرور{" "}
                        <span className="text-red-500">*</span>
                      </label>

                      <div className="relative">
                        <input
                          type={
                            showConfirmPassword
                              ? "text"
                              : "password"
                          }
                          placeholder="........"
                          className="h-[40px] w-full rounded-lg border border-[#d9dce5] bg-[#f8f9fc] px-10 text-right text-[12px] outline-none focus:border-[#2864b4]"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword(
                              !showConfirmPassword
                            )
                          }
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-[17px] text-gray-500"
                        >
                          {showConfirmPassword ? "◉" : "⊙"}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* زر التسجيل */}
                  <button
                    type="submit"
                    className="mt-2 h-[48px] w-full rounded-lg bg-[#2f67b9] text-[17px] font-bold text-white shadow-[0_4px_10px_rgba(47,103,185,0.25)] transition hover:bg-[#285ca8]"
                  >
                    سجل الآن
                  </button>

                  {/* أو */}
                  <div className="flex items-center gap-3 py-1">
                    <div className="h-px flex-1 bg-gray-200"></div>

                    <span className="text-[12px] text-gray-500">
                      أو
                    </span>

                    <div className="h-px flex-1 bg-gray-200"></div>
                  </div>

                  {/* Google */}
                  <button
                    type="button"
                    className="flex h-[40px] w-full items-center justify-center gap-3 rounded-lg border border-[#d9dce5] bg-white text-[13px] font-medium text-[#444] transition hover:bg-gray-50"
                  >
                    <span className="text-[19px] font-bold text-[#4285F4]">
                      G
                    </span>

                    سجل بواسطة جوجل
                  </button>

                  {/* تسجيل الدخول */}
                  <p className="pt-1 text-center text-[13px] text-gray-500">
                    لديك حساب بالفعل؟

                    <button
                      type="button"
                      onClick={() =>
                        navigate("/job-seeker-login")
                      }
                      className="mr-1 font-bold text-[#2864b4] transition hover:text-[#174b86]"
                    >
                      تسجيل دخول
                    </button>
                  </p>

                  {/* الوظائف */}
                  <div className="border-b border-gray-100 pb-5 pt-2">
                    <h2 className="mb-4 text-center text-[20px] font-bold text-[#252f3d]">
                      ابحث عن وظائف في غزة
                    </h2>

                    <div className="flex flex-wrap justify-center gap-2">

                      <button
                        type="button"
                        className="rounded-full bg-[#d9e4f6] px-4 py-1.5 text-[11px] text-[#35598b]"
                      >
                        في غزة
                      </button>

                      <button
                        type="button"
                        className="rounded-full bg-[#d9e4f6] px-4 py-1.5 text-[11px] text-[#35598b]"
                      >
                        وظائف في جنوب غزة
                      </button>

                      <button
                        type="button"
                        className="rounded-full bg-[#d9e4f6] px-4 py-1.5 text-[11px] text-[#35598b]"
                      >
                        في خانيونس
                      </button>

                      <button
                        type="button"
                        className="rounded-full bg-[#d9e4f6] px-4 py-1.5 text-[11px] text-[#35598b]"
                      >
                        في دير البلح
                      </button>

                      <button
                        type="button"
                        className="rounded-full bg-[#d9e4f6] px-4 py-1.5 text-[11px] text-[#35598b]"
                      >
                        في النصيرات
                      </button>

                    </div>
                  </div>

                  {/* الشروط */}
                  <p className="pt-2 text-center text-[11px] leading-5 text-gray-500">
                    بالتسجيل في موقع Skill4Job فإنك توافق على شروط وأحكام
                    استخدام الموقع، يحترم خصوصيتك ولن يشارك أي معلومات تخصك مع
                    أي جهة أخرى.
                  </p>
                </form>
              </div>
            </div>

            {/* القسم الأيسر - الصورة */}
            <div className="relative hidden min-h-full overflow-hidden md:block">

              <img
                src="../src/assets/ea3ae32afc03c7bd26eb30f388111da3cac7cfa3 (1).jpg"
                alt="Skill4Job"
                className="h-full min-h-[745px] w-full object-cover"
              />

              {/* طبقة خفيفة مثل التصميم */}
              <div className="absolute inset-0 bg-[#245a9f]/5"></div>

            </div>
          </div>
        </div>
      </main>

      {/* Footer منفصل */}
      <Footer />
    </div>
  );
}

export default JobSeekerRegister;