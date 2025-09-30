import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";
import  {doctorModel}  from "../models/doctor.models.js";
import appointmentModel from "../models/appointment.models.js";
import  {userModel}  from "../models/user.models.js";


// API for adding a doctor
const addDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      speciality,
      degree,
      experience,
      about,
      fees,
      address,
      available, // optional
      date, // optional
    } = req.body;

    const imageFile = req.file;

    //  Validate required fields (skip available & date, since we handle defaults)
    if (
      !name ||
      !email ||
      !password ||
      !imageFile ||
      !speciality ||
      !degree ||
      !experience ||
      !about ||
      !fees ||
      !address
    ) {
      return res.json({
        success: false,
        message: "All fields are required",
      });
    }

    //  Validate email format
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Invalid Email" });
    }

    //  Validate password strength
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    //  Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //  Upload image to Cloudinary
    const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
      resource_type: "image",
    });

    const imageUrl = imageUpload.secure_url;

    //  Prepare doctor data
    const doctorData = {
      name,
      email,
      image: imageUrl,
      password: hashedPassword,
      speciality,
      degree,
      experience,
      about,
      fees,
      address: JSON.parse(address), // parse JSON string to object
      available: available ?? true, // default true if not provided
      date: Date.now(), // always set current date
    };

    //  Save doctor
    const newDoctor = new doctorModel(doctorData);
    await newDoctor.save();

    res.json({ success: true, message: "Doctor added successfully" });
  } catch (error) {
    console.error(error);
    res.json({
      success: false,
      message: error.message || "Error adding doctor",
    });
  }
};

//API for login admin

const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate required fields
    if (!email || !password) {
      return res.json({ success: false, message: "All fields are required" });
    }

    if (
      email !== process.env.ADMIN_EMAIL ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return res.json({ success: false, message: "Invalid admin credentials" });
    } else {
      const token = jwt.sign(email + password, process.env.JWT_SECRET);
      // const token = jwt.sign( email+password,  process.env.JWT_SECRET, { expiresIn: '1h' });
      res.json({
        success: true,
        message: "Admin logged in successfully",
        token,
      });
    }
  } catch (error) {
    console.error(error);
    res.json({
      success: false,
      message: error.message || "Error logging in admin",
    });
  }
};

//API to get all doctors list for admin panel

const allDoctors = async (req, res) => {
  try {
    const doctors = await doctorModel.find({}).select("-password");
    res.json({ success: true, doctors });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//APi to get all appointments list

const appointmentsAdmin = async (req, res) => {
  try {
    const appointments = await appointmentModel.find({})
    res.json({ success: true, appointments });
    
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
    
  }
}


// API for appointment cancellation
const appointmentCancel = async (req, res) => {
  try {
    const { appointmentId } = req.body;

    const appointmentData = await appointmentModel.findById(appointmentId);
   
    await appointmentModel.findByIdAndUpdate(appointmentId, {
      cancelled: true,
    });

    // update slots booked in doctorData
    const { docId, slotDate, slotTime } = appointmentData;
    const doctorData = await doctorModel.findById(docId);      
    let slots_booked = doctorData.slots_booked;     
    slots_booked[slotDate] = slots_booked[slotDate].filter(
      (time) => time !== slotTime
    );
    await doctorModel.findByIdAndUpdate(docId, { slots_booked });

    res.json({ success: true, message: "Appointment cancelled successfully" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get dashboard data for admin panel
const adminDashboard = async (req, res) => {
  try {

    const doctors = await doctorModel.find({})
    const users = await userModel.find({})
    const appointments = await appointmentModel.find({})
    const dashData={
      doctors: doctors.length,
      patients: users.length,
      appointments: appointments.length,
      latestAppointment: appointments.reverse().slice(0,5)
      
    }
    res.json({ success: true, dashData });

    
  } catch (error) {
    
    console.log(error);
    res.json({ success: false, message: error.message });

  }
}


export { addDoctor, loginAdmin, allDoctors,appointmentsAdmin,appointmentCancel,adminDashboard };
