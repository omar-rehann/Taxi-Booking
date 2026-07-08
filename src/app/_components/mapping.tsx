"use client"
import { toast } from "sonner";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";

import { useState, useEffect } from "react"

function RecenterMap({ position }: { position: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(position, map.getZoom());
  }, [position, map]);
  return null;
}

function Mapping(){
  const [from,setfrom]=useState('');
  const [to,setto]=useState('');
  const [car,setcar]=useState('');
  const [payment,setpayment]=useState('');
  const [position, setPosition] = useState<[number, number]>([30.0444, 31.2357]);

  const handleChange = async () => {
     await getLocation(to);
  const now = new Date();
  const data = {
     to:to,
    from :from,
    typecar: car,
    typepayment: payment,
    time: now.toLocaleTimeString(),
    date: now.toLocaleDateString(),
  };

  try {
    const result = await fetch("http://localhost:1337/api/taxibookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data,
      }),
    });

    const response = await result.json();
      toast.success("Success! Confiirm Booking");
      setto('');
      setfrom('')

    console.log(response);
  } catch (error) {
    console.log(error);
  }
};
const getLocation = async (place: string) => {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${place}`
  );

  const data = await response.json();

  if (data.length > 0) {
    setPosition([Number(data[0].lat), Number(data[0].lon)]);
  }
};
    return(
        <>
        <div className="mapping  p-3 grid md:grid-cols-2 grid-cols-2">
            <div className="leftside m-3">
                <div className="bg-gray-100 p-6 rounded-xl shadow-lg  transition-transform duration-300">
  
  {/* Header */}
  <div className="container mb-2">
    <h3 className="text-lg font-semibold mb-3 text-[#cfa20c]">Booking</h3>
    <p className="text-gray-500 text-sm leading-6">
      Book your ride in seconds. Choose your pickup point, set your
      destination, and get matched with a nearby driver instantly.
    </p>
  </div>

  <hr className="border-gray-300 my-4" />

  {/* Booking Form */}
  <div className="content flex flex-col gap-4">
    <div className="flex flex-col gap-1">
      <label htmlFor="pickup" className="text-sm font-medium text-gray-700">
        Where from
      </label>
      <input
        type="text"
        name="pickup"
        id="pickup"
        placeholder="Enter pickup location"
        value={from}
        onChange={(e)=>setfrom(e.target.value)}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#cfa20c] transition-colors duration-300"
      />
    </div>

    <div className="flex flex-col gap-1">
      <label htmlFor="destination" className="text-sm font-medium text-gray-700">
        Where to
      </label>
      <input
        type="text"
        name="destination"
        id="destination"
        placeholder="Enter destination"
        value={to}
        onChange={(e)=>setto(e.target.value)}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#cfa20c] transition-colors duration-300"
      />
    </div>

    {/* Car Selection */}
<div className="flex flex-col gap-1">
  <label htmlFor="carType" className="text-sm font-medium text-gray-700">
    Select Car Type
  </label>
  <select
    id="carType"
    name="carType"
    value={car}
    onChange={(e)=> setcar(e.target.value)}
    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#cfa20c] transition-colors duration-300"
  >
    <option value="economy">Economy – Affordable everyday rides</option>
<option value="comfort">Comfort – Extra space & newer cars</option>
<option value="premium">Premium – Luxury vehicles</option>
<option value="suv">SUV – For groups & extra luggage</option>
<option value="van">Van – For larger groups (up to 8)</option>

<option value="luxury">Luxury – First-class comfort & style</option>
<option value="business">Business – Professional executive travel</option>
<option value="electric">Electric – Eco-friendly zero-emission rides</option>
<option value="hybrid">Hybrid – Fuel-efficient transportation</option>
<option value="sports">Sports – High-performance driving experience</option>
<option value="convertible">Convertible – Open-top driving experience</option>
<option value="family">Family – Safe rides with child-friendly features</option>
<option value="shared">Shared – Budget-friendly shared rides</option>
<option value="airport">Airport Transfer – Reliable airport pickup & drop-off</option>
<option value="wheelchair">Wheelchair Accessible – Vehicles with accessibility support</option>
  </select>
</div>

    {/* Payment Method */}
    <div>
      <h4 className="text-md font-semibold mb-2 text-gray-800">Payment Method</h4>
      <select
        value={payment}
        onChange={(e)=> setpayment(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#cfa20c] transition-colors duration-300">
        <option value="cash">Cash</option>
<option value="card">Credit / Debit Card</option>
<option value="wallet">Digital Wallet</option>

<option value="paypal">PayPal</option>
<option value="apple-pay">Apple Pay</option>
<option value="google-pay">Google Pay</option>
<option value="bank-transfer">Bank Transfer</option>
<option value="crypto">Cryptocurrency</option>
<option value="gift-card">Gift Card</option>
<option value="cash-on-delivery">Cash on Arrival</option>
<option value="prepaid">Prepaid Balance</option>
<option value="installments">Installments</option>
<option value="voucher">Voucher / Promo Code</option>
      </select>
    </div>

    <button onClick={handleChange} className="bg-[#cfa20c] text-white px-6 py-3 rounded-lg hover:bg-[#b8910b] transition-colors duration-300 cursor-pointer">
      Confirm Booking
    </button>
  </div>
</div>

            </div>
            <div className="rightside m-4">
                <MapContainer
  center={position}
  zoom={13}
  style={{ height: "500px", width: "100%" }}
>
  <TileLayer
    attribution="&copy; OpenStreetMap contributors"
    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  />

  <RecenterMap position={position} />

  <Marker position={position}>
    <Popup>{to}</Popup>
  </Marker>
</MapContainer>
     

            </div>
        </div>
        </>
    )
}
export default Mapping