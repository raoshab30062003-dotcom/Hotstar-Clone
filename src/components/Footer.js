import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Check } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0f1014] text-gray-300 ">
      <div className="max-w-7xl mx-auto  pl-20 py-12">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-2">

          {/* Company */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Company
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li className="hover:text-white cursor-pointer">
                About Us
              </li>
              <li className="hover:text-white cursor-pointer">
                Careers
              </li>
            </ul>

            <div className="mt-10 text-sm text-gray-500">
              © 2026 STAR. All Rights Reserved.
            </div>

            <div className="flex flex-wrap gap-6 mt-4 text-sm text-gray-400">
              <span className="hover:text-white cursor-pointer">
                Terms Of Use
              </span>
              <span className="hover:text-white cursor-pointer">
                Privacy Policy
              </span>
              <span className="hover:text-white cursor-pointer">
                FAQ
              </span>
            </div>
          </div>

          {/* Language */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              View Website in
            </h3>

            <div className="flex items-center gap-3 text-gray-300">
              <Check size={18} className="text-blue-400" />
              <span className="text-sm">English</span>
            </div>
          </div>

          {/* Help */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Need Help?
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li className="hover:text-white cursor-pointer">
                Visit Help Center
              </li>
              <li className="hover:text-white cursor-pointer">
                Share Feedback
              </li>
            </ul>
          </div>

          {/* Social + Apps */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Connect with Us
            </h3>

            <div className="flex gap-6 text-2xl text-gray-300 mb-8">
              <FaFacebookF className="cursor-pointer hover:text-white" />
              <FaXTwitter className="cursor-pointer hover:text-white" />
            </div>

            <div className="flex flex-wrap gap-4">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Google Play"
                className="h-12 cursor-pointer"
              />
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="App Store"
                className="h-12 cursor-pointer"
              />
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}