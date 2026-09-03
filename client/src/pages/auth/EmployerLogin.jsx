import { useNavigate } from "react-router-dom";
import Header from"../../components/Header";
import Footer from "../../components/Footer";


function EmployerLogin() {
  const navigate = useNavigate();

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f8f9fc] font-sans text-[#263447]"
    >
      <Header />

      {/* المحتوى الرئيسي */}
      <main id="home" className="px-5 py-10 md:px-10 md:py-11">
        <section className="mx-auto flex min-h-[542px] max-w-[880px] overflow-hidden rounded-[16px] bg-white shadow-[0_8px_25px_rgba(35,55,80,0.12)]">
          
          {/* نموذج تسجيل الدخول - الجهة اليمنى */}
          <div className="flex w-full flex-col justify-center bg-white px-8 py-10 md:w-1/2 md:px-[45px]">
            <div className="mx-auto w-full max-w-[390px]">

              {/* العنوان */}
              <h1 className="text-center text-[27px] font-bold leading-[1.3] text-[#1f2937] md:text-[29px]">
                تسجيل الدخول صاحب عمل
              </h1>

              {/* الوصف */}
              <p className="mt-3 text-center text-[13px] text-[#667085]">
                أهلاً بك مجدداً! قم بتسجيل الدخول لإدارة توظيفك.
              </p>

              <form className="mt-8">
                
                {/* البريد الإلكتروني */}
                <div>
                  <label
                    htmlFor="employer-email"
                    className="mb-2 block text-[14px] font-semibold text-[#303b49]"
                  >
                    البريد الإلكتروني
                  </label>

                  <input
                    id="employer-email"
                    type="email"
                    placeholder="name@company.com"
                    className="h-[51px] w-full rounded-[10px] border border-[#cbd1d9] bg-white px-5 text-right text-[14px] text-[#374151] outline-none transition placeholder:text-[#8993a1] focus:border-[#2465ad] focus:ring-2 focus:ring-[#2465ad]/10"
                  />
                </div>

                {/* كلمة المرور */}
                <div className="mt-5">
                  <label
                    htmlFor="employer-password"
                    className="mb-2 block text-[14px] font-semibold text-[#303b49]"
                  >
                    كلمة المرور
                  </label>

                  <div className="relative">
                    <input
                      id="employer-password"
                      type="password"
                      placeholder="••••••••"
                      required
                      className="h-[51px] w-full rounded-[10px] border border-[#cbd1d9] bg-white px-12 text-right text-[14px] text-[#374151] outline-none transition placeholder:text-[#8993a1] focus:border-[#2465ad] focus:ring-2 focus:ring-[#2465ad]/10"
                    />

                    {/* أيقونة العين */}
                    <svg
                      className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#7b8794]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </div>
                </div>

                {/* تذكرني ونسيت كلمة المرور */}
                <div className="mt-5 flex items-center justify-between">
                  <label className="flex cursor-pointer items-center gap-2 text-[14px] font-medium text-[#495666]">
                    <span>تذكرني</span>

                    <input
                      type="checkbox"
                      className="h-[17px] w-[17px] cursor-pointer appearance-none rounded-[5px] border border-[#c8ced6] bg-white checked:border-[#2363aa] checked:bg-[#2363aa]"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() => navigate("/forgot-password")}
                    className="text-[14px] font-semibold text-[#34638f] transition hover:text-[#174b86]"
                  >
                    هل نسيت كلمة المرور؟
                  </button>
                </div>

                {/* زر تسجيل الدخول */}
                <button
                  type="submit"
                  className="mt-6 h-[50px] w-full rounded-[8px] bg-[#2766b5] text-[16px] font-medium text-white shadow-[0_5px_12px_rgba(39,102,181,0.2)] transition hover:bg-[#1d579f]"
                >
                  تسجيل الدخول
                </button>

                {/* إنشاء حساب */}
                <p className="mt-6 text-center text-[14px] text-[#4d5967]">
                  ليس لديك حساب؟{" "}
                  <button
                    type="button"
                    onClick={() => navigate("/company-register")}
                    className="font-semibold text-[#35638c] transition hover:text-[#174b86]"
                  >
                    إنشاء حساب جديد
                  </button>
                </p>
              </form>
            </div>
          </div>

          {/* قسم الصورة - الجهة اليسرى */}
          <div className="relative hidden w-1/2 overflow-hidden md:block">
            <img
              src="../src/assets/WhatsApp Image 2026-08-27 at 4.07.01 PM.jpeg"
              alt="فريق عمل"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-[#dbe6f6]/50" />

            <div className="absolute bottom-[48px] left-1/2 z-10 w-[78%] -translate-x-1/2 rounded-[18px] bg-white/90 px-7 py-7 text-center shadow-[0_8px_25px_rgba(35,55,80,0.18)] backdrop-blur-[2px]">
              <h2 className="text-[23px] font-bold text-[#1d4f87]">
                اكتشف أفضل المواهب
              </h2>

              <p className="mt-3 text-[14px] leading-[1.8] text-[#566271]">
                انضم إلى آلاف الشركات التي تثق
                <br />
                في منصتنا لبناء فرق عمل استثنائية.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default EmployerLogin;