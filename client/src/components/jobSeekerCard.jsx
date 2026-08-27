function JobSeekerCard({image,name,job,presentage}){
    return(
        <div className="bg-[#E9EDFF] rounded-xl p-4 border-2 border-[#E9EDFF] flex gap-4 justify-between ">
            <div className='flex gap-4'>
                <img width={48} height={48} src={image} alt="seeker" className="rounded-full"/>
                <div className='flex flex-col gap-1'>
                    <p className='font-semibold'>
                        {name}
                    </p>
                    <p className='text-gray-400 font-light'>
                        {job}
                    </p>
                </div>
            </div>
            <div>
                <p className="text-[#A95A00]">
                    {presentage}%
                </p>
                <p>
                    تطابق
                </p>
            </div>
        </div>
    )
}

export default JobSeekerCard