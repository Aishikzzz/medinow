export const ambulanceCatalog = [
  {
    id: "amb-basic-1",
    name: "CityCare Basic Life Support",
    type: "BLS Ambulance",
    area: "Park Street, Kolkata",
    etaMins: 9,
    price: 1450,
    availability: "Available now",
    crew: "Driver + EMT",
    oxygenSupport: true
  },
  {
    id: "amb-icu-1",
    name: "MedRescue Cardiac ICU",
    type: "ICU Ambulance",
    area: "Salt Lake, Kolkata",
    etaMins: 14,
    price: 3200,
    availability: "Available in 8 mins",
    crew: "Driver + Paramedic + Nurse",
    oxygenSupport: true
  },
  {
    id: "amb-neonatal-1",
    name: "SafeNest Neonatal Transfer",
    type: "Neonatal Ambulance",
    area: "Ballygunge, Kolkata",
    etaMins: 18,
    price: 4100,
    availability: "Available now",
    crew: "Driver + Neonatal team",
    oxygenSupport: true
  },
  {
    id: "amb-basic-2",
    name: "RapidAid Emergency Van",
    type: "Patient Transfer",
    area: "New Town, Kolkata",
    etaMins: 12,
    price: 1250,
    availability: "Available now",
    crew: "Driver + Assistant",
    oxygenSupport: false
  }
]

export const findAmbulanceById = (ambulanceId) =>
  ambulanceCatalog.find((ambulance) => ambulance.id === ambulanceId)

export const getAmbulanceStatusSteps = (createdAt) => {
  const elapsedMinutes = Math.max(
    0,
    Math.floor((Date.now() - new Date(createdAt).getTime()) / 60000)
  )

  return [
    { label: "Booked", done: elapsedMinutes >= 0, time: "Booking confirmed" },
    { label: "Dispatched", done: elapsedMinutes >= 2, time: "Ambulance assigned" },
    { label: "On the way", done: elapsedMinutes >= 5, time: "Driver heading to pickup" },
    { label: "Arrived", done: elapsedMinutes >= 10, time: "Estimated arrival window" }
  ]
}
