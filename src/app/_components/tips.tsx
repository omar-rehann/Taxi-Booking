function Tips() {
  const tips = [
    "Book your ride in advance during rush hours to avoid delays.",
    "Always confirm your pickup location before the driver arrives.",
    "Check the driver's rating and reviews before confirming the trip.",
    "Keep your phone charged to track your ride in real-time.",
    "Share your trip details with a friend or family member for safety.",
    "Choose cashless payment for a faster and safer checkout.",
    "Verify the car's plate number matches the one in the app.",
    "Rate your driver after every trip to help improve service quality.",
    "Plan your route in advance to avoid unnecessary detours.",
    "Keep small change ready if you're paying in cash.",
    "Use the SOS button in emergencies for immediate assistance.",
    "Double-check your destination before starting the trip.",
    "Book a larger car type if you're traveling with luggage.",
    "Avoid peak hours if you want lower fares.",
    "Save your frequent addresses for faster future bookings.",
    "Always wear your seatbelt during the ride.",
    "Contact support directly through the app for any issues.",
    "Track estimated arrival time to plan your schedule better.",
    "Use in-app chat to communicate with your driver easily.",
    "Enable notifications to stay updated on your ride status.",
  ]

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-center mb-10">
        Tips for a Better Ride
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-6">
        {tips.map((tip, index) => (
          <div
            key={index}
            className="bg-gray-100 p-5  cursor-pointer rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#cfa20c] text-white font-bold mb-3">
              {index + 1}
            </div>
            <p className="text-gray-600 text-sm leading-6">{tip}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Tips