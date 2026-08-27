function StoryCard({image,name,job,description}){
    return(
        <div className="bg-white rounded-xl p-8 h-fit w-98.5 flex flex-col gap-4 justify-between " dir="rtl">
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
                <p className="text-[#424754]">
                    {description}
                    
                </p>
            </div>
        </div>
    )
}

export default StoryCard