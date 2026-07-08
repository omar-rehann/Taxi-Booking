"use client";
import { SignInButton } from "@clerk/nextjs";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
export default function LoginPage() {
   const { isSignedIn } = useUser();
    const router = useRouter();
    useEffect(() => {
        if (isSignedIn) {
            router.push("/Homepage");
        }
    }, [isSignedIn, router]);
  return (
    <div className="min-h-screen ">
    <div 
  className="w-full min-h-screen flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1499353965760-b85389474bef?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHRheGklMjBib29raW5nfGVufDB8fDB8fHww')" }}
>
  <div className="w-[50%]   m-2 p-8 rounded-xl shadow-lg bg-white/60 backdrop-blur-sm">
    <h1 className="text-3xl font-bold text-center mb-2">
      Welcome To Taxi Booking
    </h1>

    <div className="text text-center text-gray-600 mt-4 leading-7">
      <p>
        Discover fresh groceries, daily essentials, and quality products at the best prices.
      </p>
      <p>
        Shop by category, explore special offers, and enjoy a fast and convenient online shopping experience with home delivery.
      </p>
    </div>

    <div className="mt-6 text-center">
      <SignInButton mode="modal">
        <button className="bg-[#cfa20c] mt-5 text-white px-6 py-3 rounded-lg  cursor-pointer">
          Sign In
        </button>
      </SignInButton>
    </div>
  </div>
</div>
    </div>
  );
}