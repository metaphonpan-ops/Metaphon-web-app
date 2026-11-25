import staff from "../data/users.json";
import MyMenu from "../component/menu";
import Footer from "../component/footer";

export default function Staff(){
    let title = "ทีมงานของเรา";
    return(
    <div>
        <MyMenu />
        <h1>{title}</h1>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
  {/* {<!-- Card 1 -->} */}
   {/*<div key={ind}>
                    <h3>{stfObj.userFullName}</h3>
                    <p>{stfObj.userEmail}</p>
                    <p><img src={stfObj.userAvatar} className="w-sm" /></p>
                </div>*/}
  {
            staff.map((stfObj, ind) => (
               
                <div className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-center">
                  <img src={stfObj.userAvatar} className="mt-4 rounded-lg h-35 w-35" />
                </div>
    <div>
      <h3 className="text-lg font-semibold text-gray-900">{stfObj.userFullName}</h3>
      <p className="mt-2 text-sm text-gray-600">{stfObj.userEmail}</p>
      <p className="mt-2 text-sm text-gray-600">
        Short description text. Rows automatically adjust to match the tallest card in that row.
      </p>
    </div>
    <button className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
      Action
    </button>
  </div>
            ))
        }
  

 
</div>
        <Footer />
    </div>
    );
}