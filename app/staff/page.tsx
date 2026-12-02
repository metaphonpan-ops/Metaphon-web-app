'use client';
import staff from "../data/users.json";
import MyMenu from "../component/menu";
import Footer from "../component/footer";
import UserRole from "../component/userRole";
import { useState } from "react";

export default function Staff(){
    let title = "ทีมงานของเรา";
    const handleView = (Id: any) => {
      alert(`คุณเลือกโปรไฟล์ ${Id}`);
    }
    const [TmpRole, setTmpRole] = useState('');
    const [objStaff, setObjStaff] = useState(staff);
    const handleRole = (r: any) => {
      setTmpRole(r);
    } 
    let filterByRole = null;
    filterByRole = objStaff.filter(user => user.userRole.includes(TmpRole));
    const handleAddStaff = (e) => {
      e.preventDefault();
            const newStaff = {
        "userid": (filterByRole.length +1),
        "userFullName": "Methaphon Panyamark",
        "userEmail": "Methaphon.pan@mail.com",
        "userAvatar": "/images/images.jfif",
        "userRole": "Administrator",
        "userActive": true
            };
        setObjStaff((prev)=>[...prev, newStaff]);
    }

    return(
    <div>
        <MyMenu/>
        <h1>{title}</h1>
        <span className="ms-2 inline-flex items-center rounded-full bg-cyan-100 px-2.5 py-0.5 text-xs-font-medium text-cyan-800">{filterByRole.length}</span>
        <button className="ms-2 bg-orange-500 inline-flex items-center justify-center border align-middle select-none font-sans font-medium text-center transition-all duration-300 ease-in disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed data-[shape=pill]:rounded-full data-[width=full]:w-full focus:shadow-none text-sm rounded-md py-2 px-4 shadow-sm hover:shadow-md bg-orange-500 border-slate-800 text-slate-50 hover:bg-slate-700 hover:border-slate-700"
                onClick={handleAddStaff}> + Add New Staff </button>
            {/* {การอ่ายข้อมูลจาก Object array ด้วย map Function } */}
            
            <div className="flex justify-center">
                
                <button className="ms-2 bg-orange-500 inline-flex items-center justify-center border align-middle select-none font-sans font-medium text-center transition-all duration-300 ease-in disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed data-[shape=pill]:rounded-full data-[width=full]:w-full focus:shadow-none text-sm rounded-md py-2 px-4 shadow-sm hover:shadow-md bg-orange-500 border-slate-800 text-slate-50 hover:bg-slate-700 hover:border-slate-700"
                onClick={(e)=>handleRole('Administrator')}>
                    Administrator
                </button>
                <button className="ms-2 bg-blue-500 inline-flex items-center justify-center border align-middle select-none font-sans font-medium text-center transition-all duration-300 ease-in disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed data-[shape=pill]:rounded-full data-[width=full]:w-full focus:shadow-none text-sm rounded-md py-2 px-4 shadow-sm hover:shadow-md bg-blue-500 border-slate-800 text-slate-50 hover:bg-slate-700 hover:border-slate-700"
                onClick={(e)=>handleRole('Inchaing')}>
                    Staff
                </button>
                <button className="ms-2 bg-green-500 inline-flex items-center justify-center border align-middle select-none font-sans font-medium text-center transition-all duration-300 ease-in disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed data-[shape=pill]:rounded-full data-[width=full]:w-full focus:shadow-none text-sm rounded-md py-2 px-4 shadow-sm hover:shadow-md bg-green-500 border-slate-800 text-slate-50 hover:bg-slate-700 hover:border-slate-700"
                onClick={(e)=>handleRole('staff')}>
                    Inchaning
                </button>
                <button className="ms-2 bg-red-500 inline-flex items-center justify-center border align-middle select-none font-sans font-medium text-center transition-all duration-300 ease-in disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed data-[shape=pill]:rounded-full data-[width=full]:w-full focus:shadow-none text-sm rounded-md py-2 px-4 shadow-sm hover:shadow-md bg-red-500 border-slate-800 text-slate-50 hover:bg-slate-700 hover:border-slate-700"
                onClick={(e)=>handleRole('staff')}>
                    staff
                </button>
            </div>


            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* {<!-- Card 1 -->} */}
                    {
                        filterByRole.map((stfObj,ind) =>(
                        
                            <div key={ind} className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                                <div>
                                    <div className="flex justify-center items-center ">
                                        <img src={stfObj.userAvatar} className="h-64 w-64"/>
                                        
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900">
        
                                    {stfObj.userFullName}
                                    <UserRole role ={`${stfObj.userRole}`}/>
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-600">
                                        {stfObj.userEmail}
                                    </p>
                                </div>
                                <button className="mt-4 w-full rounded-lg bg-blue-300 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700" 
                                onClick={
                                    ()=>handleView(`${stfObj.userid}`)
                                    }>
                                View Profile &rarr;
                                </button>
                            </div>
                        
                        ))
                    }
            </div>

        <Footer/>
        </div>
    );
}