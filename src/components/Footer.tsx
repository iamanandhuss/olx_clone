export const Footer=()=>{
return(
    <>
    <div className="bg-[#f2f4f5] border-t border-gray-300 px-6 sm:px-10 md:px-16 lg:px-24 py-10">
  
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-[#002f34]">
    
    {/* Popular Locations */}
    <div>
      <h1 className="font-bold text-sm uppercase mb-3">
        Popular Locations
      </h1>

      <div className="space-y-2 text-sm text-gray-600">
        <p className="hover:text-black cursor-pointer">Kolkata</p>
        <p className="hover:text-black cursor-pointer">Mumbai</p>
        <p className="hover:text-black cursor-pointer">Chennai</p>
        <p className="hover:text-black cursor-pointer">Pune</p>
      </div>
    </div>

    {/* Trending Locations */}
    <div>
      <h1 className="font-bold text-sm uppercase mb-3">
        Trending Locations
      </h1>

      <div className="space-y-2 text-sm text-gray-600">
        <p className="hover:text-black cursor-pointer">Bhubaneshwar</p>
        <p className="hover:text-black cursor-pointer">Hyderabad</p>
        <p className="hover:text-black cursor-pointer">Chandigarh</p>
        <p className="hover:text-black cursor-pointer">Nashik</p>
      </div>
    </div>

    {/* About Us */}
    <div>
      <h1 className="font-bold text-sm uppercase mb-3">
        About Us
      </h1>

      <div className="space-y-2 text-sm text-gray-600">
        <p className="hover:text-black cursor-pointer">About OLX India</p>
        <p className="hover:text-black cursor-pointer">Tech@OLX</p>
        <p className="hover:text-black cursor-pointer">Careers</p>
      </div>
    </div>

    {/* OLX */}
    <div>
      <h1 className="font-bold text-sm uppercase mb-3">
        OLX
      </h1>

      <div className="space-y-2 text-sm text-gray-600">
        <p className="hover:text-black cursor-pointer">Blog</p>
        <p className="hover:text-black cursor-pointer">Help</p>
        <p className="hover:text-black cursor-pointer">Sitemap</p>
        <p className="hover:text-black cursor-pointer">
          Legal & Privacy information
        </p>
        <p className="hover:text-black cursor-pointer">
          Vulnerability Disclosure Program
        </p>
      </div>
    </div>

    {/* Follow Us */}
    <div>
      <h1 className="font-bold text-sm uppercase mb-3">
        Follow Us
      </h1>

      <div className="flex gap-4">
        
        <div className="w-9 h-9 rounded-full border border-[#002f34] flex items-center justify-center cursor-pointer hover:bg-[#002f34] hover:text-white transition">
          F
        </div>

        <div className="w-9 h-9 rounded-full border border-[#002f34] flex items-center justify-center cursor-pointer hover:bg-[#002f34] hover:text-white transition">
          I
        </div>

        <div className="w-9 h-9 rounded-full border border-[#002f34] flex items-center justify-center cursor-pointer hover:bg-[#002f34] hover:text-white transition">
          T
        </div>

      </div>
    </div>
  </div>

  {/* Bottom Footer */}
  <div className="border-t border-gray-300 mt-10 pt-5 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
    
    <p>© 2026 OLX Clone. All rights reserved.</p>

    
  </div>
</div>
    </>
)
}
