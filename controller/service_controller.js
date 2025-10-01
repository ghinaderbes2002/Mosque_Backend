import prisma from "../prisma/prismaClient.js";

export const GetServicesByMosque = async (req, res) => {
  const { mosque_id } = req.query;

  if (!mosque_id) {
    return res.status(400).json({ msg: "mosque_id is required" });
  }

  try {
    const services = await prisma.services.findMany({
      where: { mosque_id: parseInt(mosque_id) }
    });

    res.status(200).json({
      state: "success",
      count: services.length,
      services
    });
  } catch (error) {
    console.error("GetServicesByMosque error:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};
