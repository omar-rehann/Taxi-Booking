import { UserButton } from "@clerk/nextjs"
import Link from "next/link"
function Header(){
    return(
        <>
        <header className="flex justify-between items-center bg-[#F8F9FA] shadow-2xl p-2  p-3">
            <div className="logo">
                <img src="image/booking.jpg" className="w-[70px] rounded" alt="logo" />

            </div>
            <div className="links hidden md:block">
                <nav>
                    <ul className="flex ">
                        <li className="ms-4 me-4 cursor-pointer font-bold  transition-colors duration-300 hover:text-[#cfa20c]">
                           <Link href="/Homepage">Home</Link>
                        </li>
                        
                        <li className="ms-4 me-4 cursor-pointer font-bold  transition-colors duration-300 hover:text-[#cfa20c]">
                                      <Link href="/Historypage">History</Link>

                        </li>
                        <li className="ms-4 me-4 cursor-pointer font-bold  transition-colors duration-300 hover:text-[#cfa20c]">
                             <Link href="/Tipspage">Tips</Link>

                        </li>

                    </ul>
                </nav>

            </div>
            <div className="userlogin">
                <UserButton/>

            </div>
        </header>
        </>
    )
}
export default Header