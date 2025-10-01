// controller/prayer_controller.js

import adhan from "adhan";
const { PrayerTimes, CalculationMethod, Coordinates } = adhan;

export const GetPrayerTimes = (req, res) => {
  const { lat, lng } = req.query;

  if (!lat || !lng) {
    return res.status(400).json({ msg: "Latitude and longitude are required" });
  }

  const latitude = parseFloat(lat);
  const longitude = parseFloat(lng);

  if (isNaN(latitude) || isNaN(longitude)) {
    return res.status(400).json({ msg: "Invalid coordinates" });
  }

  const coordinates = new Coordinates(latitude, longitude);
  const params = CalculationMethod.MuslimWorldLeague(); // يمكنك تغييره لـ Egyptian أو ISNA

  const now = new Date();
  const prayerTimes = new PrayerTimes(coordinates, now, params);

  res.status(200).json({
    state: "success",
    location: { latitude, longitude },
    date: now.toDateString(),
    times: {
      fajr: prayerTimes.fajr.toLocaleTimeString(),
      sunrise: prayerTimes.sunrise.toLocaleTimeString(),
      dhuhr: prayerTimes.dhuhr.toLocaleTimeString(),
      asr: prayerTimes.asr.toLocaleTimeString(),
      maghrib: prayerTimes.maghrib.toLocaleTimeString(),
      isha: prayerTimes.isha.toLocaleTimeString()
    }
  });
};
