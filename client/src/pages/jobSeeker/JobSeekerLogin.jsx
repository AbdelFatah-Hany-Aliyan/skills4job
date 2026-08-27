import { useNavigate } from "react-router-dom";
import Header from "../../Header";
import Footer from "../../Footer";
import "./index.css";

function JobSeekerLogin() {
  const navigate = useNavigate();

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f7f8fc] font-sans text-[#263447]"
    >
      {/* الهيدر */}
      <Header />

      {/* المحتوى الرئيسي */}
      <main className="px-5 py-10 md:px-10 md:py-11">
        <section className="mx-auto flex min-h-[542px] max-w-[880px] overflow-hidden rounded-[16px] bg-white shadow-[0_8px_25px_rgba(35,55,80,0.12)]">
          
          {/* نموذج تسجيل الدخول - الجهة اليمنى */}
          <div className="flex w-full flex-col justify-center bg-white px-8 py-10 md:w-1/2 md:px-[45px]">
            <div className="mx-auto w-full max-w-[390px]">

              {/* العنوان */}
              <h1 className="text-center text-[27px] font-bold leading-[1.3] text-[#1f2937] md:text-[29px]">
                تسجيل الدخول باحث عن عمل
              </h1>

              {/* الوصف */}
              <p className="mt-3 text-center text-[13px] text-[#667085]">
                مرحباً بك مجدداً! يرجى إدخال بياناتك للوصول إلى حسابك.
              </p>

              <form className="mt-8">
                
                {/* البريد الإلكتروني */}
                <div>
                  <label
                    htmlFor="job-seeker-email"
                    className="mb-2 block text-[14px] font-semibold text-[#303b49]"
                  >
                    البريد الإلكتروني
                    <span className="mr-1 text-[#e05252]">*</span>
                  </label>

                  <input
                    id="job-seeker-email"
                    type="email"
                    placeholder="name@company.com"
                    className="h-[51px] w-full rounded-[10px] border border-[#cbd1d9] bg-white px-5 text-right text-[14px] text-[#374151] outline-none transition placeholder:text-[#8993a1] focus:border-[#2465ad] focus:ring-2 focus:ring-[#2465ad]/10"
                  />
                </div>

                {/* كلمة المرور */}
                <div className="mt-5">
                  <label
                    htmlFor="job-seeker-password"
                    className="mb-2 block text-[14px] font-semibold text-[#303b49]"
                  >
                    كلمة المرور
                    <span className="mr-1 text-[#e05252]">*</span>
                  </label>

                  <div className="relative">
                    <input
                      id="job-seeker-password"
                      type="password"
                      placeholder="••••••••"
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
                    onClick={() => navigate("/job-seeker-register")}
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
              src='../src/assets/loginJobSeeker.jpg'
              alt="Skill4Job"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* طبقة شفافة مثل التصميم */}
            <div className="absolute inset-0 bg-[#dce7f5]/80" />

            {/* المحتوى */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-10 text-center">

              {/* الشعار */}
              <div className="flex h-[80px] w-[80px] items-center justify-center rounded-[16px] border-2 border-[#2b65a5] bg-white shadow-[0_5px_14px_rgba(30,75,130,0.18)]">
                <span className="text-[13px] font-bold text-[#19529a]">
                  Skill4Job
                </span>
              </div>

              {/* اسم الموقع */}
              <h2 className="mt-5 text-[31px] font-bold leading-none text-[#19529a]">
                Skill4Job
              </h2>

              {/* الوصف */}
              <p className="mt-6 max-w-[350px] text-[15px] leading-[1.8] text-[#4a5564]">
                منصة التوظيف الذكية التي تربط الكفاءات بالفرص
                <br />
                باستخدام الذكاء الاصطناعي.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* الفوتر */}
      <Footer />
    </div>
  );
}

export default JobSeekerLogin;