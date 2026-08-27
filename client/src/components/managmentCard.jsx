function ManagmentCard({manageTitle,manageDescription,icon}) {
    return(
        <div className="flex flex-col gap-3 items-center justify-center py-4 bg-[#F9F9FF] w-[378.66px] h-60.5 rounded-lg">
            <div className="w-13 h-13 bg-[#E1E8FF] rounded flex items-center justify-center">
                <img src="" alt="" width={8} height={8}/>
            </div>
            <p className="w-68.25 h-12 text-2xl font-bold text-[#121B2E] text-center">{manageTitle}</p>
            <p className="w-68.25 h-12 text-sm font-[400px] text-center">{manageDescription}</p>
        </div>
    )
}

export default ManagmentCard