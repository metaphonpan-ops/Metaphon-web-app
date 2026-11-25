import staff from "../data/users.json";

export default function Staff(){
    return(
    <div>
        {/* การอ่านข้อมูลจาก Object array ด้วย Map Function*/}
        staff.map((stfObj,ind) => (
            <div key={ind}>
                <h3>{stfObj.userFullName}</h3>
                <p>{stfObj.userEmail}</p>
                <p>{img src={stfObj.userAvatar} /></p>
            </div>
        )) 
    </div>
    );
}