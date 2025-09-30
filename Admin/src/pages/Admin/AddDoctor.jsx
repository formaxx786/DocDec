import React, { useState, useContext } from "react";
import { assets } from "../../assets/assets";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";

const AddDoctor = () => {
  const [docImg, setDocImg] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [experience, setExperience] = useState("1 Year");
  const [fees, setFees] = useState("");
  const [about, setAbout] = useState("");
  const [speciality, setSpeciality] = useState("General Physician");
  const [degree, setDegree] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");

  const { backendUrl, aToken } = useContext(AdminContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (!docImg) {
        return toast.error("Image Not Selected");
      }
      const formData = new FormData();
      formData.append("image", docImg);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("experience", experience);
      formData.append("fees", Number(fees));
      formData.append("about", about);
      formData.append("speciality", speciality);
      formData.append("degree", degree);
      formData.append(
        "address",
        JSON.stringify({ line1: address1, line2: address2 })
      );

      // console log form data
      formData.forEach((value, key) => {
        console.log(`${key} : ${value}`);
      });

      const { data } = await axios.post(
        backendUrl + "/api/admin/add-doctor",
        formData,
        { headers: { aToken } }
      );
      if(data.success)
      {
        toast.success(data.message)
        setDocImg(false)
        setName('')
        setPassword('')
        setEmail('')
        setAddress1('')
        setAddress2('')
        setDegree('')
        setDegree('')
        setFees('')
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
      console.log(error);
      
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="max-w-vw mx-5 p-8 bg-white  shadow-2xl rounded-xs border border-gray-100"
    >
      <p className="text-4xl font-bold text-gray-900 mb-8 text-center">
        Add Doctor
      </p>
      <div className="space-y-8">
        <div className="flex flex-col items-center gap-4 p-8 border-2 border-dashed border-[#5f6FFF]/30 rounded-3xl bg-[#5f6FFF]/5">
          <label htmlFor="doc-img" className="cursor-pointer">
            <img
              src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
              alt=""
              className="w-32 h-32 mx-auto rounded-full"
            />
          </label>
          <input
            onChange={(e) => setDocImg(e.target.files[0])}
            type="file"
            id="doc-img"
            hidden
          />
          <p className="text-gray-700 text-center font-medium">
            Upload doctor <br /> picture
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <p className="text-lg font-semibold text-gray-800 mb-3">
                Doctor Name
              </p>
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                type="text"
                placeholder="Name"
                required
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#5f6FFF]/30 focus:border-[#5f6FFF] outline-none transition-all"
              />
            </div>
            <div>
              <p className="text-lg font-semibold text-gray-800 mb-3">
                Doctor Email
              </p>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                placeholder="Email"
                required
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#5f6FFF]/30 focus:border-[#5f6FFF] outline-none transition-all"
              />
            </div>
            <div>
              <p className="text-lg font-semibold text-gray-800 mb-3">
                Doctor Password
              </p>
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="password"
                placeholder="Password"
                required
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#5f6FFF]/30 focus:border-[#5f6FFF] outline-none transition-all"
              />
            </div>
            <div>
              <p className="text-lg font-semibold text-gray-800 mb-3">
                Experience
              </p>
              <select
                onChange={(e) => setExperience(e.target.value)}
                value={experience}
                name=""
                id=""
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#5f6FFF]/30 focus:border-[#5f6FFF] outline-none transition-all"
              >
                <option value="1 Year">1 Year</option>
                <option value="2 Year">2 Year</option>
                <option value="3 Year">3 Year</option>
                <option value="4 Year">4 Year</option>
                <option value="5 Year">5 Year</option>
                <option value="6 Year">6 Year</option>
                <option value="7 Year">7 Year</option>
                <option value="8 Year">8 Year</option>
                <option value="9 Year">9 Year</option>
                <option value="10 Year">10 Year</option>
              </select>
            </div>
            <div>
              <p className="text-lg font-semibold text-gray-800 mb-3">Fees</p>
              <input
                onChange={(e) => setFees(e.target.value)}
                value={fees}
                type="Number"
                placeholder="Fees"
                required
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#5f6FFF]/30 focus:border-[#5f6FFF] outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-lg font-semibold text-gray-800 mb-3">
                Speciality
              </p>
              <select
                onChange={(e) => setSpeciality(e.target.value)}
                value={speciality}
                name=""
                id=""
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#5f6FFF]/30 focus:border-[#5f6FFF] outline-none transition-all"
              >
                <option value="General Physician">General Physician</option>
                <option value="Gynecologist">Gynecologist</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Pediatricians">Pediatricians</option>
                <option value="Neurologist">Neurologist</option>
                <option value="Gastroenterologist">Gastroenterologist</option>
              </select>
            </div>
            <div>
              <p className="text-lg font-semibold text-gray-800 mb-3">
                Education
              </p>
              <input
                onChange={(e) => setDegree(e.target.value)}
                value={degree}
                type="text"
                placeholder="Education"
                required
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#5f6FFF]/30 focus:border-[#5f6FFF] outline-none transition-all"
              />
            </div>
            <div>
              <p className="text-lg font-semibold text-gray-800 mb-3">
                Address
              </p>
              <input
                onChange={(e) => setAddress1(e.target.value)}
                value={address1}
                type="text"
                placeholder="address 1"
                required
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#5f6FFF]/30 focus:border-[#5f6FFF] outline-none transition-all mb-3"
              />
              <input
                onChange={(e) => setAddress2(e.target.value)}
                value={address2}
                type="text"
                placeholder="address 2"
                required
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#5f6FFF]/30 focus:border-[#5f6FFF] outline-none transition-all"
              />
            </div>
          </div>
        </div>
        <div>
          <p className="text-lg font-semibold text-gray-800 mb-3">
            About Doctor
          </p>
          <textarea
            onChange={(e) => setAbout(e.target.value)}
            value={about}
            placeholder="Write about doctor"
            rows={5}
            required
            className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#5f6FFF]/30 focus:border-[#5f6FFF] outline-none transition-all"
          ></textarea>
        </div>
        <button className="w-full bg-[#5f6FFF] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#4a5de8] transition-all duration-300">
          Add Doctor
        </button>
      </div>
    </form>
  );
};

export default AddDoctor;
