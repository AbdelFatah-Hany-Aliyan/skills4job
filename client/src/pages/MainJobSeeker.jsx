import React from 'react';
import mainJobSeeker from '../assets/mainJobSeeker.jpg'
import jogseekeMain1 from '../assets/jobseekerMain1.jpg'
import jogseekeMain2 from '../assets/jobseekerMain2.jpg'
import jogseekeMain3 from '../assets/jobseekerMain3.jpg'
import jawwal from '../assets/jawwal-logo.png'
import BoP from '../assets/BOP.png'
import WFP from '../assets/WFP.png'
import unrwa from '../assets/unrwa.png'

const MainJobSeeker = () => {

  const jobs = ['عن بعد', 'المحاسبة', 'IT', 'التعليم', 'صيدلة', 'مستودع', 'كاشير', 'بائع', 'موارد بشرية', 'التسويق', 'إدارة', 'خدمة العملاء', 'مبيعات', 'المزيد ...']

  return (
    <div className="w-full min-h-screen bg-[#F4F7FE] text-[#1E293B]" dir="rtl">
      
      <section className="flex flex-col items-center pt-20 pb-16 px-4 text-center" dir='rtl'>
        <h1 className="text-4xl md:text-5xl font-bold text-[#1E3A8A] mb-8">ابحث عن وظيفة أحلامك</h1>
        
        <div className="bg-white p-2 rounded-full shadow-md flex flex-col md:flex-row w-full max-w-4xl mb-6">
          <input 
            type="text" 
            placeholder="المسمى الوظيفي، الكلمات الرئيسية أو الشركة" 
            className="flex-1 px-6 py-3 outline-none bg-transparent"
          />
          <div className="hidden md:block w-px bg-gray-200 mx-2"></div>
          <input 
            type="text" 
            placeholder="المنطقة أو مدينة" 
            className="flex-1 px-6 py-3 outline-none bg-transparent"
          />
          <button className="bg-[#2563EB] text-white px-8 py-3 rounded-full font-medium hover:bg-blue-700 transition">
            بحث
          </button>
        </div>

        <p className="text-gray-600 mb-6 font-medium">ابحث ضمن +39,000 وظيفة فعالة على أكبر موقع للوظائف في غزة</p>

        <div className="flex flex-col items-center">
          <span className="text-[#2563EB] font-semibold mb-4">البحث عن وظائف في غزة</span>
          <div className="flex flex-wrap justify-center gap-2 max-w-3xl">
            {jobs.map(tag => (
              <span key={tag} className="px-4 py-1 bg-white text-gray-700 rounded-full text-sm shadow-sm border border-gray-100 cursor-pointer hover:bg-gray-50">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 text-right">
          <div className='flex flex-col mb-5'>
            <p className="text-3xl md:text-4xl font-bold text-black mb-4">
         اعثر على الوظيفة التي
          </p>
            <span className='text-3xl md:text-4xl font-bold text-[#0051B6]'>
              تناسب مهاراتك
            </span>
          </div>
          <p className="text-gray-600 text-lg leading-relaxed">
            نحن نستخدم الذكاء الاصطناعي لمساعدتك في العثور على أفضل الوظائف المناسبة لمهاراتك وخبراتك بكل سهولة.
          </p>
        </div>
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="w-full max-w-md aspect-square bg-gray-200 rounded-2xl overflow-hidden shadow-lg relative">
             <img src={mainJobSeeker} alt="" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">كيف يغير Skill4Job مسارك المهني؟</h2>
          <p className="text-gray-500">أدوات متطورة مصممة خصيصاً لدعمك في التميز أمام أصحاب العمل وإيجاد الفرصة المثالية.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-8 shadow-sm flex flex-col md:col-span-2">
            <h3 className="text-xl font-bold text-gray-900 mb-2">مطابقة الوظائف بالذكاء الاصطناعي</h3>
            <p className="text-gray-500 mb-6 max-w-md">نطابق بين مهاراتك و خبراتك مع أفضل الوظائف المتاحة بفضل خوارزمياتنا الذكية لضمان حصولك على الفرصة الأنسب.</p>
            <div className="mt-auto self-start">
              <span className="inline-flex items-center text-sm font-medium text-orange-500 bg-orange-50 px-3 py-1 rounded-md">
                اكتشف ميزة الـ AI
              </span>
            </div>
          </div>

          <div className="bg-[#FEF3C7] rounded-2xl p-8 flex flex-col justify-center h-full">
            <h3 className="text-xl font-bold text-gray-900 mb-2">تحليل السيرة الذاتية</h3>
            <p className="text-gray-700 mb-4">احصل على ملاحظات ذكية لتحسين سيرتك الذاتية وتعزيز فرصك لتبدو كأفضل مرشح.</p>
            <div className="mt-auto flex gap-1">
              <span className="w-2 h-2 rounded-full bg-orange-400"></span>
              <span className="w-2 h-2 rounded-full bg-orange-400"></span>
              <span className="w-2 h-2 rounded-full bg-orange-400"></span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm flex flex-col h-full">
            <h3 className="text-xl font-bold text-gray-900 mb-2">تتبع الطلبات</h3>
            <p className="text-gray-500 mb-6">تابع حالة طلبات التوظيف واستقبل إشعارات فورية بكل جديد.</p>
            <div className="mt-auto flex gap-2">
              <span className="px-3 py-1 bg-orange-50 text-orange-600 text-xs rounded">قيد المراجعة</span>
              <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs rounded">مقبول</span>
            </div>
          </div>

          <div className="bg-[#1E293B] rounded-2xl p-8 text-white flex flex-col md:col-span-2 justify-between items-start md:flex-row md:items-center h-full">
             <div>
               <h3 className="text-xl font-bold mb-2">مستعد للخطوة القادمة؟</h3>
               <p className="text-gray-300">انضم إلينا الآن. الباحثون عن عمل مثل الكثيرين بدأوا مسيرتهم المهنية.</p>
             </div>
             <button className="mt-6 md:mt-0 bg-white text-[#1E293B] px-6 py-2 rounded-md font-semibold hover:bg-gray-100 transition">
               انشئ حسابك مجانا
             </button>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">قصص حقيقية</h2>
            <p className="text-gray-500">كيف ساعدنا الباحثين عن عمل مثلك في العثور على وظائف أحلامهم</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#F8FAFC] border-t-4 border-blue-500 rounded-xl p-6 shadow-sm">
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                "كنت أبحث عن عمل في مجال دراستي لسنتين، بفضل ميزة التوافق في Skill4Job، حصلت على المقابلة الأولى بعد شهر، واشتغلت في وظيفتي الحالية!"
              </p>
              <div className="flex items-center gap-4">
                  <img src={jogseekeMain1} alt='' className="w-10 h-10 bg-gray-300 rounded-full shrink-0"/>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">أحمد خليل</h4>
                  <p className="text-xs text-gray-500">مستقل - تصميم جرافيك</p>
                </div>
              </div>
            </div>

            <div className="bg-[#F8FAFC] border-t-4 border-blue-500 rounded-xl p-6 shadow-sm">
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                "المنصة رائعة وسهلة الاستخدام. تمكنت من إيجاد فرصة عمل تناسب طموحاتي وتخصصي في غضون أسابيع قليلة من التسجيل."
              </p>
              <div className="flex items-center gap-4">
                <img src={jogseekeMain2} alt='' className="w-10 h-10 bg-gray-300 rounded-full shrink-0"/>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">ليلى منصور</h4>
                  <p className="text-xs text-gray-500">أخصائي تسويق</p>
                </div>
              </div>
            </div>

            <div className="bg-[#F8FAFC] border-t-4 border-blue-500 rounded-xl p-6 shadow-sm">
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                "بفضل الله ثم بفضل منصتكم، لقد حصلت على وظيفة في مجالي بعد تخرجي بفترة قصيرة، أنصح كل خريج جديد بالبحث عن الوظائف في Skill4Job."
              </p>
              <div className="flex items-center gap-4">
                <img src={jogseekeMain3} alt='' className="w-10 h-10 bg-gray-300 rounded-full shrink-0"/>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">سامي عبد الفتاح</h4>
                  <p className="text-xs text-gray-500">مهندس برمجيات</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">من هي الشركات التي توظف على Skill4Job؟</h2>
          <p className="text-gray-500 text-sm">تثق العديد من كبرى الشركات والمؤسسات المحلية في خدماتنا</p>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12">
          
            <img src={jawwal} alt='' className="w-28 h-15 bg-white rounded-lg shadow-sm flex items-center justify-center p-4"/>
          
          <div className="w-32 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center p-4">
            {/* <img src={}/> */}
          </div>
          <div className="w-32 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center p-4">
            <img src={unrwa} alt=''/>
          </div>
          <div className="w-32 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center p-4">
            <img src={WFP} alt=''/>
          </div>
          <div className="w-32 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center p-4">
            <img src={BoP} alt='' className='w-12'/>
          </div>
        </div>
      </section>

    </div>
  );
};

export default MainJobSeeker;
