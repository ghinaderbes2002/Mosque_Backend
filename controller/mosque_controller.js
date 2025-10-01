import prisma from "../prisma/prismaClient.js";

export const GetMosqueRatings = async (req, res) => {
  const { id } = req.params;

  try {
    const ratings = await prisma.ratings.findMany({
      where: {
        mosque_id: parseInt(id),
      },
      include: {
        users: {
          select: {
            user_id: true,
            name_user: true,
          },
        },
      },
      orderBy: {
        rating_id: "desc",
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




// مثال توسيع الـ endpoint الخاص بـ getMosques
export const GetAllMosquesSimple = async (req, res) => {
  try {
    const mosques = await prisma.mosques.findMany({
      include: {
        mosque_images: true, // رجع الصور مع كل مسجد
      },
    });

    res.status(200).json({
      mosques,
    });
  } catch (error) {
    console.error("GetMosques error:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};

export const GetMosquesWithDetails = async (req, res) => {
  try {
    const mosques = await prisma.mosques.findMany({
      include: {
        services: true,
        activities: true,
        mosque_images: {
          select: {
            image_url: true,
          },
        },
      },
    });

    res.status(200).json({
      state: "success",
      count: mosques.length,
      mosques,
    });
  } catch (error) {
    console.error("GetMosquesWithDetails error:", error);
    res.status(500).json({ state: "false", msg: "Internal server error" });
  }
};
export const GetFilteredMosques = async (req, res) => {
  try {
    const { name, area, services } = req.query;
    const where = {};

    if (name) {
      where.name_mosque = { contains: name };
    }

    if (area) {
      where.address = { contains: area };
    }

    if (services) {
      const servicesArray = services.split(",");
      where.services = {
        some: {
          service_name: { in: servicesArray },
        },
      };
    }

    const mosques = await prisma.mosques.findMany({
      where,
      include: {
        services: true,
        activities: true,
      },
    });

    res.status(200).json({ state: "success", count: mosques.length, mosques });
  } catch (error) {
    console.error("GetFilteredMosques error:", error);
    res.status(500).json({ state: "false", msg: "Internal server error" });
  }
};

export const GetNearestMosque = async (req, res) => {
  const { lat, lng } = req.query;

  if (!lat || !lng) {
    return res.status(400).json({ msg: "Latitude and longitude are required" });
  }

  const userLat = parseFloat(lat);
  const userLng = parseFloat(lng);

  function deg2rad(deg) {
    return deg * (Math.PI / 180);
  }

  function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
    const R = 6371; // نصف قطر الأرض بالكيلومترات
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) *
        Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  try {
    const mosques = await prisma.mosques.findMany();

    let nearestMosque = null;
    let minDistance = Infinity;

    for (const mosque of mosques) {
      const d = getDistanceFromLatLonInKm(
        userLat,
        userLng,
        mosque.latitude,
        mosque.longitude
      );
      if (d < minDistance) {
        minDistance = d;
        nearestMosque = mosque;
      }
    }

    if (!nearestMosque) {
      return res.status(404).json({ msg: "No mosques found" });
    }

    res.status(200).json({ state: "success", mosque: nearestMosque });
  } catch (error) {
    console.error("GetNearestMosque error:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};

export const GetMosqueById = async (req, res) => {
  const { id } = req.params;

  try {
    const mosque = await prisma.mosques.findUnique({
      where: { mosque_id: parseInt(id) },
      include: {
        services: {
          select: {
            service_id: true,
            service_name: true,
            description: true,
          },
        },
        activities: {
          select: {
            activity_id: true,
            name: true,
            details: true,
          },
        },
        ratings: {
          select: {
            rating_id: true,
            rating_value: true,
            comment: true,
            user_id: true,
          },
        },
        mosque_images: {
          select: {
            image_id: true,
            image_url: true,
          },
        },
      },
    });

    if (!mosque) {
      return res.status(404).json({ msg: "Mosque not found" });
    }

    // حساب المتوسط من التقييمات
    const ratings = mosque.ratings;
    const average_rating =
      ratings.length > 0
        ? (
            ratings.reduce((sum, r) => sum + r.rating_value, 0) / ratings.length
          ).toFixed(2)
        : null;

    res.status(200).json({
      state: "success",
      mosque: {
        ...mosque,
        average_rating: average_rating
          ? parseFloat(average_rating)
          : "لا يوجد تقييمات",
      },
    });
  } catch (error) {
    console.error("GetMosqueById error:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};

export const GetHistoricalMosques = async (req, res) => {
  try {
    const mosques = await prisma.mosques.findMany({
      where: { is_historical: true },
      include: {
        services: true,
        activities: true,
        mosque_images: true,
      },
    });

    res.status(200).json({
      state: "success",
      count: mosques.length,
      mosques,
    });
  } catch (error) {
    console.error("GetHistoricalMosques error:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};
