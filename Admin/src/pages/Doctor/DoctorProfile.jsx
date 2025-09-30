import React from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import { useContext } from "react";
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const DoctorProfile = () => {
  const { dToken, profileData, setProfileData, getProfileData,backendUrl } =
    useContext(DoctorContext);
  const { currency } = useContext(AppContext);
  const [isEdit, setIsEdit] = useState(false);
  const updateProfile = async () => {
    try {
      const updateData ={
        address:profileData.address,
        fees:profileData.fees,
        available:profileData.available,

      }
      const {data} = await axios.post(backendUrl + "/api/doctor/update-profile", updateData,{headers: {dToken}})
      if(data.success){
        toast.success(data.message);
        setIsEdit(false);
        getProfileData();

      }else{
        toast.error(data.message);
      }
      
    } catch (error) {
      
      toast.error(error.message);
      console.log(error);
      
    }
  }

  useEffect(() => {
    if (dToken) {
      getProfileData();
    }
  }, [dToken]);

  return (
    profileData && (
      <div className="w-full p-4 sm:p-6 lg:p-8">
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col md:flex-row gap-6 md:gap-8">
            <div className="flex justify-center md:justify-start">
              <img
                src={profileData.image}
                alt=""
                className="w-32 h-32 bg-[#5f6FFF] sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-gray-200"
              />
            </div>
            <div className="flex-1 space-y-4 sm:space-y-6">
              <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800">
                {profileData.name}
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <p className="text-lg sm:text-xl text-gray-600">
                  {profileData.degree} - {profileData.speciality}
                </p>
                <button className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm sm:text-base w-fit">
                  {profileData.experience}
                </button>
              </div>

              {/* Doc About */}
              <div className="space-y-2">
                <p className="text-lg sm:text-xl font-semibold text-gray-800">
                  About:
                </p>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  {profileData.about}
                </p>
              </div>
              <p className="text-lg sm:text-xl text-gray-800">
                Appointment Fee:{" "}
                <span className="font-semibold text-green-600">
                  {isEdit ? (
                    <input
                      type="number"
                      onChange={(e) =>
                        setProfileData((prev) => ({
                          ...prev,
                          fees: e.target.value,
                        }))
                      }
                      value={profileData.fees}
                    />
                  ) : (
                    profileData.fees
                  )}
                  {currency}
                </span>
              </p>
              <div className="flex gap-2 py-2">
                <p className="text-lg sm:text-xl font-semibold text-gray-800">
                  Address:{" "}
                </p>
                <p className="font-normal text-gray-600 text-sm sm:text-base">
                  {isEdit ? (
                    <input
                      type="text"
                      onChange={() =>
                        setProfileData((prev) => ({
                          ...prev,
                          address: { ...prev.address, line1: e.target.value },
                        }))
                      }
                      value={profileData.address.line1}
                    />
                  ) : (
                    profileData.address.line1
                  )}
                  <br />
                  {isEdit ? (
                    <input
                      type="text"
                      onChange={() =>
                        setProfileData((prev) => ({
                          ...prev,
                          address: { ...prev.address, line2: e.target.value },
                        }))
                      }
                      value={profileData.address.line2}
                    />
                  ) : (
                    profileData.address.line2
                  )}
                </p>
              </div>
              <div className="flex items-center gap-1 pt-2">
                <input
                onChange={()=>isEdit && setProfileData(prev => ({...prev, available:!prev.available}))} 
                  checked={profileData.available}
                  type="checkbox"
                  name=""
                  id=""
                  className="w-4 h-4 sm:w-5 sm:h-5"
                />
                <label
                  htmlFor=""
                  className="text-gray-700 text-sm sm:text-base"
                >
                  Available
                </label>
              </div>
{
  isEdit ? <button
                onClick={updateProfile}
                className="bg-[#5f6FFF] text-white px-6 py-2 sm:px-8 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
              >
                Save
              </button>

              :  <button
                onClick={() => setIsEdit(true)}
                className="bg-[#5f6FFF] text-white px-6 py-2 sm:px-8 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
              >
                Edit
              </button>

}


              
             
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default DoctorProfile;
