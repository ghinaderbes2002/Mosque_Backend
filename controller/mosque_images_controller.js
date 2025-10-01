import prisma from "../prisma/prismaClient.js";

export const AddMosqueImage = async (req, res) => {
  const { image_url, mosque_id } = req.body;

  if (!image_url || !mosque_id) {
    return res
      .status(400)
      .json({ msg: "image_url and mosque_id are required" });
  }

  try {
    // تحقق من وجود المسجد
    const mosque = await prisma.mosques.findUnique({
      where: { mosque_id: parseInt(mosque_id) },
    });

    if (!mosque) {
      return res.status(404).json({ msg: "Mosque not found" });
    }

    const newImage = await prisma.mosque_images.create({
      data: {
        image_url,
        mosque_id: parseInt(mosque_id),
      },
    });

    res.status(201).json({
      state: "success",
      msg: "Image added successfully",
      image: newImage,
    });
  } catch (error) {
    console.error("AddMosqueImage error:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};

export const GetMosqueImagesByMosqueId = async (req, res) => {
  const { mosque_id } = req.query;

  if (!mosque_id) {
    return res.status(400).json({ msg: "mosque_id is required" });
  }

  try {
    const images = await prisma.mosque_images.findMany({
      where: {
        mosque_id: parseInt(mosque_id),
      },
      select: {
        image_id: true,
        image_url: true,
      },
    });

    res.status(200).json({
      state: "success",
      count: images.length,
      images,
    });
  } catch (error) {
    console.error("GetMosqueImagesByMosqueId error:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};

export const DeleteMosqueImage = async (req, res) => {
  const { image_id } = req.body;

  try {
    const image = await prisma.mosque_images.findUnique({
      where: { image_id: parseInt(image_id) },
    });

    if (!image) {
      return res.status(404).json({ msg: "Image not found" });
    }

    await prisma.mosque_images.delete({
      where: { image_id: parseInt(image_id) },
    });

    res.status(200).json({
      state: "success",
      msg: "Image deleted successfully",
    });
  } catch (error) {
    console.error("DeleteMosqueImage error:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};
