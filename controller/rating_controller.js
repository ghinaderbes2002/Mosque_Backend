import prisma from "../prisma/prismaClient.js";



export const AddRating = async (req, res) => {
  const { mosque_id, user_id, rating_value, comment } = req.body;

  try {
    const mosque = await prisma.mosques.findUnique({
      where: { mosque_id: parseInt(mosque_id) },
    });
    if (!mosque) return res.status(404).json({ msg: "Mosque not found" });

    const user = await prisma.users.findUnique({
      where: { user_id: parseInt(user_id) },
    });
    if (!user) return res.status(404).json({ msg: "User not found" });

    const existingRating = await prisma.ratings.findFirst({
      where: {
        mosque_id: parseInt(mosque_id),
        user_id: parseInt(user_id),
      },
    });

    if (existingRating) {
      return res.status(200).json({
        state: "duplicate",
        msg: "You have already rated this mosque",
      });
    }

    const newRating = await prisma.ratings.create({
      data: {
        rating_value: parseInt(rating_value),
        comment,
        user_id: parseInt(user_id),
        mosque_id: parseInt(mosque_id),
      },
    });

    res.status(201).json({
      state: "success",
      msg: "Rating added",
      rating: newRating,
    });
  } catch (error) {
    console.error("AddRating error:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};


  

  export const GetMosqueRatings = async (req, res) => {
    // const { id } = req.body;
    const { id } = req.params; 

    try {
      const ratings = await prisma.ratings.findMany({
        where: { mosque_id: parseInt(id) },
        orderBy: { rating_id: "desc" },
        include: {
          users: {
            select: {
              user_id: true,
              name_user: true,
            },
          },
        },
      });

      res.status(200).json({
        state: "success",
        count: ratings.length,
        ratings,
      });
    } catch (error) {
      console.error("GetMosqueRatings error:", error);
      res.status(500).json({ msg: "Internal server error" });
    }
  };
  

  export const DeleteRating = async (req, res) => {
    const { ratingId } = req.params;
  
    try {
      await prisma.ratings.delete({
        where: { rating_id: parseInt(ratingId) }
      });
  
      res.status(200).json({ state: "success", msg: "Rating deleted" });
    } catch (error) {
      console.error("DeleteRating error:", error);
      res.status(500).json({ msg: "Internal server error" });
    }
  };
  