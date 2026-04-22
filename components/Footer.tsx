import { Github, Phone, Linkedin, Mail, Facebook } from 'lucide-react'
import Image from 'next/image'

export function Footer() {
  return (
    <footer className="relative text-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8 overflow-hidden w-full">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/Background.png"
          alt="Background"
          width={2000}
          height={500}
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl w-full mx-auto">
        <div className="grid grid-cols-1  lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Brand */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-2">
            <div className="flex items-center space-x-2 mb-3 sm:mb-4">
              <div className="w-10 h-10 sm:w-auto sm:h-auto ">
                <Image src="/logo.png" alt="logo" width={54} height={54} />
              </div>
              <span className="text-lg sm:text-xl font-bold">Face Wash Fox</span>
            </div>
            <p className="text-sm sm:text-base text-gray-400 mb-3 sm:mb-4 w-[900px]">
              Face Wash Fox là chuỗi cửa hàng rửa mặt công nghệ cao dành cho mọi người ra đời tạo nên khái niệm mới về công nghệ chăm sóc da mặt, là sự kết hợp giữa công nghệ hydra facial hiện đại và tối ưu hóa quy trình chăm sóc da để giúp khách hàng có được một làn da đẹp dễ dàng hơn bao giờ hết. Đơn giản, mọi thứ đều bắt đầu từ việc rửa mặt.
            </p>
            <p className="text-sm sm:text-base text-gray-400 mb-3 sm:mb-4 max-w-md">
              Hotline: <strong className='text-white'>0889866666</strong>
            </p>
            <p className="text-sm sm:text-base text-gray-400 mb-3 sm:mb-4 max-w-md">
              Email: <strong className='text-white'>info@facewashfox.com</strong>
            </p>
            <div className="flex space-x-3 sm:space-x-4">
              <a href="tel:0889866666" className="text-gray-400 hover:text-white transition-colors">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="https://www.facebook.com/facewashfox" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              {/* <a href="https://www.linkedin.com/company/facewashfox/posts/?feedView=all" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="mailto:info@facewashfox.com" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              </a> */}
            </div>
          </div>

          {/* Quick Links */}

        </div>

        <div className="border-t border-white/20 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center">
          <p className="text-xs sm:text-sm text-white/80">
            © 2025 Face Wash Fox. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
