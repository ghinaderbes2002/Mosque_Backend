import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const CreateMosque = async (req, res) => {
  console.log("CreateMosque reached", req.body, req.files);

  try {
    const {
      name_mosque,
      address,
      latitude,
      longitude,
      phone_number,
      is_historical,
    } = req.body;

    const latitudeNum = parseFloat(latitude);
    const longitudeNum = parseFloat(longitude);
    const isHistoricalBool = is_historical === "true" || is_historical === true;

    const newMosque = await prisma.mosques.create({
      data: {
        name_mosque,
        address,
        latitude: latitudeNum,
        longitude: longitudeNum,
        phone_number,
        is_historical: isHistoricalBool,
      },
    });

    // ✅ حفظ كل صورة مرفوعة
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const imageUrl = `/assets/${file.filename}`;

        await prisma.mosque_images.create({
          data: {
            mosque_id: newMosque.mosque_id,
            image_url: imageUrl,
          },
        });
      }
    }

    res.status(201).json({
      state: "success",
      msg: "Mosque created with images if provided",
      mosque: newMosque,
    });
  } catch (error) {
    console.error("CreateMosque error:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};



  
  export const UpdateMosque = async (req, res) => {
    const { id } = req.params;
    const data = req.body;
  
    try {
      const updatedMosque = await prisma.mosques.update({
        where: { mosque_id: parseInt(id) },
        data
      });
      

      
      res.status(200).json({
        state: "success",
        msg: "Mosque updated",
        mosque: updatedMosque
      });
    } catch (error) {
      console.error("UpdateMosque error:", error);
      res.status(500).json({ msg: "Internal server error" });
    }
  };
  
  export const DeleteMosque = async (req, res) => {
    const { id } = req.params;
  
    try {
      await prisma.mosques.delete({
        where: { mosque_id: parseInt(id) }
      });
  
      res.status(200).json({
        state: "success",
        msg: "Mosque deleted"
      });
    } catch (error) {
      console.error("DeleteMosque error:", error);
      res.status(500).json({ msg: "Internal server error" });
    }
  };
  




export const AddService = async (req, res) => {
  const { service_name, description, mosque_id } = req.body;

  if (!service_name || !description || !mosque_id) {
    return res.status(400).json({ msg: "All fields are required" });
  }

  try {
    // تحقق من أن المسجد موجود
    const mosque = await prisma.mosques.findUnique({
      where: { mosque_id: parseInt(mosque_id) }
    });

    if (!mosque) {
      return res.status(404).json({ msg: "Mosque not found" });
    }

    const newService = await prisma.services.create({
      data: {
        service_name,
        description,
        mosque_id: parseInt(mosque_id)
      }
    });

    res.status(201).json({
      state: "success",
      msg: "Service added successfully",
      service: newService
    });
  } catch (error) {
    console.error("AddService error:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};



export const DeleteService = async (req, res) => {
  const { id } = req.body;

  try {
    // تحقق إن كانت الخدمة موجودة
    const service = await prisma.services.findUnique({
      where: { service_id: parseInt(id) }
    });

    if (!service) {
      return res.status(404).json({ msg: "Service not found" });
    }

    // احذف الخدمة
    await prisma.services.delete({
      where: { service_id: parseInt(id) }
    });

    res.status(200).json({
      state: "success",
      msg: "Service deleted successfully"
    });
  } catch (error) {
    console.error("DeleteService error:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};


export const AddActivity = async (req, res) => {
  const { name, details, mosque_id } = req.body;

  if (!name || !details || !mosque_id) {
    return res.status(400).json({ msg: "All fields are required" });
  }

  try {
    const newActivity = await prisma.activities.create({
      data: {
        name,
        details,
        mosque_id: parseInt(mosque_id)
      }
    });

    res.status(201).json({
      state: "success",
      msg: "Activity added",
      activity: newActivity
    });
  } catch (error) {
    console.error("AddActivity error:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};

export const DeleteActivite = async (req, res) => {
  const { activity_id } = req.query;

  if (!activity_id) {
    return res.status(400).json({ msg: "activity_id is required" });
  }

  try {
    const existing = await prisma.activities.findUnique({
      where: { activity_id: parseInt(activity_id) }
    });

    if (!existing) {
      return res.status(404).json({ msg: "Activity not found" });
    }

    await prisma.activities.delete({
      where: { activity_id: parseInt(activity_id) }
    });

    res.status(200).json({
      state: "success",
      msg: "Activity deleted"
    });
  } catch (error) {
    console.error("DeleteActivite error:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};
