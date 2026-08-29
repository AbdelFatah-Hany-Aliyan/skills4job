import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ResetPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [code, setCode] = useState(["", "", "", "", "", ""]);

  const handleCodeChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      document.getElementById(`code-${index + 1}`)?.focus();
    }
  };

  const handleSendCode = () => {
    console.log("إرسال رمز التحقق إلى:", email);
  };

  const handleVerifyCode = () => {
    console.log("رمز التحقق:", code.join(""));

    // الانتقال إلى واجهة التحقق من البريد الإلكتروني
    navigate("/verify-email");
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f8f9fc] px-5 py-12 font-sans text-[#263447] md:px-10"
    >
      {/* وضعنا dir=ltr هنا فقط حتى يكون النموذج يسار والصورة يمين */}
      <main
        dir="ltr"
        className="mx-auto flex min-h-[660px] max-w-[1180px] overflow-hidden rounded-[15px] bg-white shadow-[0_8px_28px_rgba(35,55,80,0.12)]"
      >
        {/* القسم الأيسر - النموذج */}
        <section
          dir="rtl"
          className="flex w-full items-center justify-center bg-white px-6 py-12 md:w-1/2 md:px-14"
        >
          <div className="w-full max-w-[395px]">
            {/* العنوان */}
            <h1 className="text-center text-[30px] font-bold text-[#1d2b3c]">
              استعادة كلمة المرور
            </h1>

            <p className="mt-4 text-center text-[14px] leading-7 text-[#66717e]">
              أدخل بريدك الإلكتروني المرتبط بحسابك وسنرسل لك رمز تحقق
              <br />
              مكون من 6 أرقام إلى بريدك الإلكتروني.
            </p>

            {/* البريد الإلكتروني */}
            <div className="mt-7">
              <label
                htmlFor="email"
                className="mb-2 block text-[13px] font-semibold text-[#303b49]"
              >
                البريد الإلكتروني
              </label>

              <div className="relative">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="البريد الإلكتروني"
                  className="h-[52px] w-full rounded-[12px] border border-[#d3d8df] bg-white px-12 pr-4 text-right text-[14px] text-[#374151] outline-none placeholder:text-[#9aa2ad] focus:border-[#2465ad] focus:ring-2 focus:ring-[#2465ad]/10"
                />

                <svg
                  className="absolute left-4 top-1/2 h-[21px] w-[21px] -translate-y-1/2 text-[#657180]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </div>
            </div>

            {/* زر إرسال الرمز */}
            <button
              type="button"
              onClick={handleSendCode}
              className="mt-5 h-[55px] w-full rounded-[12px] bg-[#2867b8] text-[17px] font-semibold text-white shadow-[0_5px_12px_rgba(39,102,181,0.22)] transition hover:bg-[#1d579f]"
            >
              إرسال رمز التحقق
            </button>

            {/* عنوان رمز التحقق */}
            <p className="mt-5 text-center text-[13px] font-semibold text-[#495563]">
              أدخل رمز التحقق
            </p>

            {/* خانات رمز التحقق */}
            <div
              dir="ltr"
              className="mt-5 flex justify-center gap-3 sm:gap-4"
            >
              {code.map((digit, index) => (
                <input
                  key={index}
                  id={`code-${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleCodeChange(e.target.value, index)}
                  onKeyDown={(e) => {
                    if (
                      e.key === "Backspace" &&
                      !code[index] &&
                      index > 0
                    ) {
                      document
                        .getElementById(`code-${index - 1}`)
                        ?.focus();
                    }
                  }}
                  className="h-[51px] w-[45px] rounded-[10px] border border-[#d3d8df] bg-white text-center text-[20px] font-semibold text-[#2867b8] outline-none focus:border-[#2465ad] focus:ring-2 focus:ring-[#2465ad]/10 sm:w-[52px]"
                />
              ))}
            </div>

            {/* زر التحقق */}
            <button
              type="button"
              onClick={handleVerifyCode}
              className="mt-5 h-[55px] w-full rounded-[12px] bg-[#20579f] text-[17px] font-semibold text-white shadow-[0_5px_12px_rgba(32,87,159,0.22)] transition hover:bg-[#174b86]"
            >
              تحقق من الرمز
            </button>

            {/* العودة لتسجيل الدخول */}
            <button
              type="button"
              onClick={() => navigate("/signin")}
              className="mx-auto mt-7 flex items-center gap-2 text-[14px] font-medium text-[#486989] transition hover:text-[#20579f]"
            >
              <svg
                className="h-[19px] w-[19px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>

              العودة لتسجيل الدخول
            </button>
          </div>
        </section>

        {/* القسم الأيمن - الصورة */}
        <section
          dir="rtl"
          className="relative hidden w-1/2 items-center justify-center overflow-hidden bg-[#eef3fc] md:flex"
        >
          {/* الخلفية */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#eef1f8] via-[#e8ebf3] to-[#9eb2df]" />

          {/* المحتوى */}
          <div className="relative z-10 flex w-full max-w-[470px] flex-col items-center px-8 text-center">
            <h2 className="text-[29px] font-bold text-[#16457c]">
              اكتشف مسارك المهني
            </h2>

            <p className="mt-5 text-[16px] leading-7 text-[#566271]">
              منصة ذكية تربط الكفاءات بالفرص المناسبة، مع أدوات
              <br />
              متقدمة لتطوير مسارك المهني.
            </p>

            {/* الصورة */}
            <div className="mt-14 flex w-full items-center justify-center rounded-[15px] bg-white/35 p-4 shadow-[0_12px_35px_rgba(69,96,150,0.12)] backdrop-blur-sm">
              <div className="flex h-[235px] w-full items-center justify-center overflow-hidden rounded-[12px] bg-white">
                <img
                  src="../src/assets/2ad89b6c11bb9748a3f5370a3baffa8ee0978308 (1).jpg"
                  alt="اكتشف مسارك المهني"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default ResetPassword;