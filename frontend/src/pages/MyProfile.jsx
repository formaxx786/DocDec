import React, { useContext, useState } from "react";
import {assets} from '../assets/assets'
import { AppContext } from "../context/AppContext";
import axios from 'axios';
import { toast } from'react-toastify';

const MyProfile = () => {

  
  const { userData,setUserData,token,backendUrl,loadUserProfileData } = useContext(AppContext);
  const [editMode, setEditMode] = useState(false);

  const [image, setImage] = useState(false);

  const updateUserProfileData = async () => {

          try {
           const formData = new FormData();
           formData.append("name", userData.name); 
           formData.append("phone", userData.phone); 
           formData.append("address", JSON.stringify(userData.address)); 
           formData.append("gender", userData.gender); 
           formData.append("dob", userData.dob); 
           image && formData.append("image", image);
           const { data } = await axios.post(backendUrl + "/api/user/update-profile", formData, { headers: {token} } );

           if(data.success){
             toast.success(data.message)
             await loadUserProfileData()
             setEditMode(false)
            
             setImage(false)
           }else{
             toast.error(data.message)
           }

          } catch (error) {
            
            console.error(error);
            toast.error(error.message)
            
          }


  }
  

  return userData && (
    <div className="max-w-4xl mx-auto p-6 bg-gradient-to-br from-[#5f6FFF]/5 to-[#5f6FFF]/10 min-h-screen py-8">

    {
      editMode? <label htmlFor="image">
        <div className="inline-block relative cursor-pointer">
          <img className="w-32 h-32 rounded-2xl object-cover border-4 border-white shadow-lg opacity-60" src={image? URL.createObjectURL(image):userData.image} alt="" />
          <img className="w-10 absolute bottom-12 right-12" src={image? '':assets.upload_icon} alt="" />
        </div>
        <input onChange={(e)=>setImage(e.target.files[0])} type="file" id="image" hidden />
      </label>
      :<img 
            src={userData.image} 
            alt="Profile" 
            className="w-32 h-32 rounded-2xl object-cover border-4 border-white shadow-lg"
          />
    }


      {/* Profile Header */}
      <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 flex flex-col sm:flex-row items-center gap-8 border border-gray-100">
        <div className="relative">
          
          
        </div>
        <div className="flex-1 text-center sm:text-left">
          {editMode ? (
            <input
              type="text"
              value={userData.name}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, name: e.target.value }))
              }
              className="text-3xl font-bold text-gray-900 border-2 border-gray-200 rounded-xl px-6 py-3 focus:ring-4 focus:ring-[#5f6FFF]/30 focus:border-[#5f6FFF] outline-none transition-all w-full max-w-md mx-auto sm:mx-0"
            />
          ) : (
            <h1 className="text-3xl font-bold text-gray-900">{userData.name}</h1>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Information */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-8 bg-[#5f6FFF] rounded-full"></div>
            <h2 className="text-2xl font-semibold text-gray-800">CONTACT INFORMATION</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2 uppercase tracking-wide">Email id</label>
            
              <p className="text-gray-900 text-lg font-medium">{userData.email}</p>
            
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2 uppercase tracking-wide">Phone</label>
              {editMode ? (
                <input
                  type="text"
                  value={userData.phone}
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#5f6FFF]/30 focus:border-[#5f6FFF] outline-none transition-all"
                />
              ) : (
                <p className="text-gray-900 text-lg font-medium">{userData.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2 uppercase tracking-wide">Address</label>
              {editMode ? (
                <div className="space-y-3">
                  <input
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line1: e.target.value },
                      }))
                    }
                    value={userData.address.line1}
                    type="text"
                    className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#5f6FFF]/30 focus:border-[#5f6FFF] outline-none transition-all"
                  />
                  <input
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line2: e.target.value },
                      }))
                    }
                    value={userData.address.line2}
                    type="text"
                    className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#5f6FFF]/30 focus:border-[#5f6FFF] outline-none transition-all"
                  />
                </div>
              ) : (
                <p className="text-gray-900 text-lg font-medium">
                  {userData.address.line1}, <br />
                  {userData.address.line2}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Basic Information */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-8 bg-[#5f6FFF] rounded-full"></div>
            <h2 className="text-2xl font-semibold text-gray-800">BASIC INFORMATION</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2 uppercase tracking-wide">Gender</label>
              {editMode ? (
                <select
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, gender: e.target.value }))
                  }
                  value={userData.gender}
                  className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#5f6FFF]/30 focus:border-[#5f6FFF] outline-none transition-all"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="No">Prefer Not Say</option>
                </select>
              ) : (
                <p className="text-gray-900 text-lg font-medium">{userData.gender}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2 uppercase tracking-wide">Date of Birth</label>
              {editMode ? 
                <input 
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, dob: e.target.value }))
                  } 
                  type="date" 
                  className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#5f6FFF]/30 focus:border-[#5f6FFF] outline-none transition-all"
                />
              : (
                <p className="text-gray-900 text-lg font-medium">{userData.dob}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="text-center mt-12">
        {editMode ? (
          <button 
            onClick={updateUserProfileData} 
            className="bg-[#5f6FFF] text-white px-12 py-4 rounded-xl font-semibold text-lg hover:bg-[#4a5de8] transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl"
          >
             Save Changes
          </button>
        ) : (
          <button 
            onClick={() => setEditMode(true)} 
            className="bg-[#5f6FFF] text-white px-12 py-4 rounded-xl font-semibold text-lg hover:bg-[#4a5de8] transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl"
          >
             Edit Profile
          </button>
        )}
      </div>
    </div>
  );
};

export default MyProfile;