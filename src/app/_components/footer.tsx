import Link from "next/link";

function Footer() {
 
  return (
       <footer className="bg-gray-900 text-white pt-12 mt-4 ">
      <div className="max-w-6xl mx-auto px-6">
    
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-10">
    
          {/* Logo + About */}
          <div>
            <h2 className="font-bold text-2xl">Taxi Booking</h2>
            <p className="text-gray-400 text-sm leading-6 mt-3">
              Book your ride anytime, anywhere. Fast, safe, and reliable
              taxi service at your fingertips — get where you need to
              go, hassle-free.
            </p>
    
            {/* Social */}
            <div className="flex gap-4 mt-4">
              <a href="#" className="hover:text-blue-500 transition-colors duration-300">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="hover:text-sky-400 transition-colors duration-300">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="hover:text-pink-500 transition-colors duration-300">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors duration-300">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
    
          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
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
          </div>
    
          {/* image */}
          <div className="image grid grid-cols-3 gap-1.5 text-center">
            <img className="w-[120px] rounded cursor-pointer hover:scale-105 transition-transform duration-300" src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=500&auto=format&fit=crop&q=60" alt="taxi car" />
            <img className="w-[120px] rounded cursor-pointer hover:scale-105 transition-transform duration-300" src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=500&auto=format&fit=crop&q=60" alt="taxi city" />
            <img className="w-[120px] rounded cursor-pointer hover:scale-105 transition-transform duration-300" src="https://images.unsplash.com/photo-1502877338535-766e1452684a?w=500&auto=format&fit=crop&q=60" alt="taxi driver" />
            <img className="w-[120px] rounded cursor-pointer hover:scale-105 transition-transform duration-300" src="https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=500&auto=format&fit=crop&q=60" alt="taxi ride" />
            <img className="w-[120px] rounded cursor-pointer hover:scale-105 transition-transform duration-300" src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=500&auto=format&fit=crop&q=60" alt="taxi night" />
          </div>
    
          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to our newsletter for ride offers, updates, and exclusive discounts.
            </p>
    
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 rounded-l-md text-white bg-gray-800 outline-none"
              />
              <button className="bg-[#cfa20c] px-4 rounded-r-md hover:bg-[#b8910b] transition-colors duration-300">
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
    
        </div>
    
        {/* Bottom */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
    
          <ul className="flex gap-4 mb-3 md:mb-0">
            <li><a className="hover:text-white transition-colors duration-300" href="#">Privacy Policy</a></li>
            <li><a className="hover:text-white transition-colors duration-300" href="#">Terms</a></li>
            <li><a className="hover:text-white transition-colors duration-300" href="#">Cookies</a></li>
          </ul>
    
          <p>© 2026 Taxi Booking. All rights reserved.</p>
    
        </div>
    
      </div>
    </footer>
  );
}

export default Footer;