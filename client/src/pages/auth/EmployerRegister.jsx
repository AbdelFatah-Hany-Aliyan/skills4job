import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from"../../components/Header";

import Footer from "../../components/Footer";

function EmployerRegister() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();

    if (email === "example@company.com") {
      setEmailError(
        "هذا البريد الإلكتروني مسجل مسبقاً، يرجى تسجيل الدخول أو استخدام بريد آخر"
      );
      return;
    }

    setEmailError("");

    console.log({
      firstName,
      lastName,
      email,
      password,
    });

    // لاحقًا نضع هنا الانتقال للخطوة التالية
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f8f9fc] font-sans text-[#263447]"
    >
      <Header />

      <main className="px-5 py-8 md:px-10 md:py-10">
        <section className="mx-auto flex min-h-[760px] max-w-[1050px] overflow-hidden rounded-[15px] bg-white shadow-[0_8px_28px_rgba(35,55,80,0.12)]">
          {/* قسم النموذج - اليمين */}
          <section className="flex w-full items-center justify-center bg-white px-7 py-12 md:w-1/2 md:px-12">
            <div className="w-full max-w-[420px]">
              <h1 className="text-center text-[30px] font-bold text-[#1d2b3c] md:text-[34px]">
                تسجيل حساب شركة
              </h1>

              <p className="mt-4 text-center text-[14px] text-[#66717e]">
                انضم إلينا لإدارة عمليات التوظيف الخاصة بك بذكاء.
              </p>

              <form onSubmit={handleRegister} className="mt-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="mb-2 block text-[13px] font-semibold text-[#303b49]"
                    >
                      الاسم الأول
                      <span className="mr-1 text-red-500">*</span>
                    </label>

                    <input
                      id="firstName"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="الاسم الأول"
                      className="h-[48px] w-full rounded-[9px] border border-[#d9dee6] bg-white px-4 text-right text-[14px] outline-none transition placeholder:text-[#9aa2ad] focus:border-[#2465ad] focus:ring-2 focus:ring-[#2465ad]/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lastName"
                      className="mb-2 block text-[13px] font-semibold text-[#303b49]"
                    >
                      اسم العائلة
                      <span className="mr-1 text-red-500">*</span>
                    </label>

                    <input
                      id="lastName"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="اسم العائلة"
                      className="h-[48px] w-full rounded-[9px] border border-[#d9dee6] bg-white px-4 text-right text-[14px] outline-none transition placeholder:text-[#9aa2ad] focus:border-[#2465ad] focus:ring-2 focus:ring-[#2465ad]/10"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="email"
                    className="mb-2 block text-[13px] font-semibold text-[#303b49]"
                  >
                    البريد الإلكتروني
                    <span className="mr-1 text-red-500">*</span>
                  </label>

                  <input
                    id="email"
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailError("");
                    }}
                    placeholder="example@company.com"
                    className={`h-[48px] w-full rounded-[9px] border bg-white px-4 text-left text-[14px] outline-none transition placeholder:text-[#9aa2ad] focus:ring-2 ${
                      emailError
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                        : "border-[#d9dee6] focus:border-[#2465ad] focus:ring-[#2465ad]/10"
                    }`}
                  />

                  {emailError && (
                    <p className="mt-2 text-right text-[12px] font-medium text-red-500">
                      {emailError}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="password"
                    className="mb-2 block text-[13px] font-semibold text-[#303b49]"
                  >
                    كلمة المرور
                    <span className="mr-1 text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="h-[48px] w-full rounded-[9px] border border-[#d9dee6] bg-white px-12 pr-4 text-right text-[14px] outline-none transition placeholder:text-[#9aa2ad] focus:border-[#2465ad] focus:ring-2 focus:ring-[#2465ad]/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7b8794]"
                    >
                      {showPassword ? (
                        <svg
                          className="h-5 w-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        >
                          <path d="m3 3 18 18" />
                          <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                          <path d="M9.9 4.2A10.8 10.8 0 0 1 12 4c5.5 0 9.3 5 9.3 8s-3.8 8-9.3 8a10.7 10.7 0 0 1-4.1-.8" />
                          <path d="M6.2 6.2C4.1 7.7 2.7 10 2.7 12c0 3 3.8 8 9.3 8" />
                        </svg>
                      ) : (
                        <svg
                          className="h-5 w-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        >
                          <path d="M2.7 12S6.2 5.5 12 5.5 21.3 12 21.3 12 17.8 18.5 12 18.5 2.7 12 2.7 12Z" />
                          <circle cx="12" cy="12" r="2.5" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 h-[52px] w-full rounded-[9px] bg-[#2867b8] text-[16px] font-semibold text-white shadow-[0_5px_12px_rgba(39,102,181,0.22)] transition hover:bg-[#1d579f]"
                >
                  سجل الآن
                </button>

                <div className="my-5 flex items-center gap-3">
                  <div className="h-px flex-1 bg-[#e2e6eb]" />
                  <span className="text-[13px] text-[#7b8794]">أو</span>
                  <div className="h-px flex-1 bg-[#e2e6eb]" />
                </div>

                <button
                  type="button"
                  className="flex h-[46px] w-full items-center justify-center gap-3 rounded-[9px] border border-[#d9dee6] bg-white text-[14px] font-medium text-[#3d4855] transition hover:bg-[#f8f9fc]"
                >
                  <span className="text-[20px] font-bold text-[#4285F4]">
                    G
                  </span>
                  سجل بواسطة جوجل
                </button>

                <p className="mt-5 text-center text-[14px] text-[#66717e]">
                  لديك حساب بالفعل؟
                  <button
                    type="button"
                    onClick={() => navigate("/signin")}
                    className="mr-1 font-semibold text-[#2867b8] transition hover:text-[#174b86]"
                  >
                    تسجيل دخول
                  </button>
                </p>

                <div className="my-6 h-px bg-[#e7eaee]" />

                <p className="text-center text-[12px] leading-6 text-[#66717e]">
                  بالتسجيل في موقع Skill4Job فإنك توافق على شروط وأحكام استخدام
                  الموقع. نحترم خصوصيتك ولن نشارك أي معلومات تخصك مع أي طرف آخر.
                </p>
              </form>
            </div>
          </section>

          {/* قسم الصورة - اليسار */}
          <section className="relative hidden w-1/2 overflow-hidden bg-[#eef3fc] md:block">
            <img
              src="../src/assets/337e24ee0ef5a62a17ea570ecd1644a1b61e9dfc (1).jpg"
              alt="تسجيل حساب شركة"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </section>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default EmployerRegister;