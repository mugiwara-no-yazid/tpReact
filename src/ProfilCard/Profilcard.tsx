import { useState } from "react"

interface ProfileInterface{
    name : string,
    address : string,
    email : string,
    city : string,
    image: string,
    state:string,
    country:string,
    phone:string
}

function ProfilCard({name, address, email, city,image,state,country,phone} : ProfileInterface) {
  const [like,setLike] = useState<boolean>(false);
  const handleClick =()=>{
    setLike(!like)
  }
  return (
    
    <div className="flex justify-center border-red-500 border-4 items-center min-h-90 bg-gray-100 mb-10">
      <div className="bg-white rounded-2xl shadow-xl w-[900px] p-8 grid grid-cols-3 gap-6">
        {/* RIGHT — Avatar & stats */}
        <UserImage image={image}/>
        {/* MIDDLE — Info */}
        <UserInfo email={email} city={city} state={state} country={country} phone={phone}/>
        {/* LEFT — Profile basic info */}
        <UserNameAndAdresse name={name} address={address}/>
        <button style={
          
          {backgroundColor:like?"green":"white",
          color:like?"white":"black",
          border:like?"none":"solid black 2px"
        }
      }
      onClick={handleClick}
      
      >Like</button>
      </div>
      <div>
      </div>
    </div>
  )
}

function UserNameAndAdresse({name, address} : ProfileInterface)
{
    return <div className="flex flex-col justify-center items-start space-y-3">
          <h1 className="text-3xl font-bold text-gray-800">{name}</h1>
          <h3 className="text-gray-500">{address}</h3>

          <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Edit Profile
          </button>
        </div>
}
function UserInfo({email, city,state,country,phone} : ProfileInterface)
{
    return <div className="info flex flex-col justify-start space-y-4 text-gray-700">
          <p><span className="font-semibold">Email:</span> {email}</p>
          <p><span className="font-semibold">City:</span>{city}</p>
          <p><span className="font-semibold">State:</span> {state}</p>
          <p><span className="font-semibold">Country:</span> {country}</p>
          <p><span className="font-semibold">Phone:</span> {phone}</p>
    </div>
}
function UserImage({image}:ProfileInterface)
{
    return <div className="profil flex flex-col items-center space-y-6">
          <img
            src={image}
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
          />

          <div className="Statistique w-full text-center space-y-3 flex">
            <div>
              <p className="text-sm text-gray-500 mr-10 ml-10">YOUR RATING</p>
              <span className="text-2xl font-bold text-blue-600">53%</span>
            </div>

            <div>
              <p className="text-sm text-gray-500">ACTIVITY</p>
              <span className="text-2xl font-bold text-green-500">90%</span>
            </div>
          </div>
    </div>
}
export default ProfilCard