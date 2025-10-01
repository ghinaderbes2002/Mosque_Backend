import prisma from "../prisma/prismaClient.js";
export const GetActivitiesByMosque = async (req, res) => {
    const { mosque_id } = req.query;
  
    if (!mosque_id) {
      return res.status(400).json({ msg: "mosque_id is required" });
    }
  
    try {
      const activities = await prisma.activities.findMany({
        where: { mosque_id: parseInt(mosque_id) }
      });
  
      res.status(200).json({
        state: "success",
        count: activities.length,
        activities
      });
    } catch (error) {
      console.error("GetActivitiesByMosque error:", error);
      res.status(500).json({ msg: "Internal server error" });
    }
  };
  