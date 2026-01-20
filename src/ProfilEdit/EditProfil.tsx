import type { ChangeEvent } from "react";
import type { FormEvent } from "react"
import { useState } from "react";

type FormData ={
  name : string,
  email: string,
  phone: string,
}
function EditProfil()
{
  const [formData,setFormData] = useState<FormData>({name:"",email:"",phone:""})
  const handleSubmit = (e:FormEvent)=>{
    e.preventDefault();
    alert(`${formData.name} ${formData.email} ${formData.phone}`)
  }
  const handleChange=(e:ChangeEvent)=>{
    const {name,value} = e.target;
    console.log(name);
     console.log(value);
     setFormData({...formData,[name]:value})
   /* const name =e.target.name;
    setFormData((prev:FormData)=>{
      ...prev, prev[name]:data
    })*/

  }
    return <div  className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <form onSubmit={handleSubmit}
    className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8 space-y-6"
  >
    <h2 className="text-2xl font-bold text-gray-800 text-center">
      Informations personnelles
    </h2>
    <div>
      <label className="block text-sm font-medium text-gray-700">Nom complet</label>
      <input
        value={formData.name}
        onChange={handleChange}
        type="text"
        name="name"
        required
        className="mt-1 w-full p-2 rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700">Email</label>
      <input
      value={formData.email}
        type="email"
        name="email"
        onChange={handleChange}
        required
        className="mt-1 w-full p-2 rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>

    <div>
      <label className="block text-sm font-medium text-gray-700">Téléphone</label>
      <input
      value={formData.tel}
        type="tel"
        onChange={handleChange}
        name="phone"
        className="mt-1 w-full p-2 rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>

   {/* <div>
      <label className="block text-sm font-medium text-gray-700">Adresse</label>
      <input
        type="text"
        name="address"
        className="mt-1 w-full p-2 rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Ville</label>
        <input
          type="text"
          name="city"
          className="mt-1 w-full p-2 rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">État / Région</label>
        <input
          type="text"
          name="state"
          className="mt-1 w-full p-2 rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
    </div>

    <div>
      <label className="block text-sm font-medium text-gray-700">Pays</label>
      <input
        type="text"
        name="country"
        className="mt-1 w-full p-2 rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>*/}
    <button
      type="submit"
      className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold
             hover:bg-blue-700 transition duration-300"
    >
      Envoyer
    </button>
  </form>
    </div>
}

export default EditProfil