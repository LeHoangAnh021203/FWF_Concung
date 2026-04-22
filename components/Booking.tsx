"use client";

import { Calendar, Gift, Phone, Mail } from "lucide-react";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

type Branch = {
  id: number;
  name: string;
  lat: number;
  lng: number;
};

type SortedBranch = Branch & { distanceKm?: number };

const branchesData: Branch[] = [
  {
    id: 1,
    name: "Vincom Center Bà Triệu",
    lat: 21.0114912,
    lng: 105.8499469,
  },
  {
    id: 2,
    name: "Vinhomes Westpoint - W2 01S01",
    lat: 21.0119945,
    lng: 105.7857439,
  },
  {
    id: 3,
    name: "Imperia Sky Garden - Toà C, Shophouse C07",
    lat: 20.9982419,
    lng: 105.8663047,
  },
  { id: 4, name: "Đảo Ngọc Ngũ Xã", lat: 21.0452304, lng: 105.8406443 },
  { id: 5, name: "Kosmo Tây Hồ", lat: 21.0679772, lng: 105.8016754 },
  { id: 6, name: "Yên Hoa", lat: 21.0510172, lng: 105.8384213 },
  { id: 7, name: "Vinhomes SkyLake", lat: 21.0200702, lng: 105.7809455 },
  {
    id: 8,
    name: "Vincom Phạm Ngọc Thạch",
    lat: 21.0070567,
    lng: 105.8326319,
  },
  {
    id: 9,
    name: "Face Wash Fox - Starlake",
    lat: 21.0523645,
    lng: 105.7926943,
  },
  {
    id: 10,
    name: "Vinhome Green Bay - Đại Lộ Thăng Long",
    lat: 21.0013349,
    lng: 105.784505,
  },
  { id: 11, name: "Hanoi Tower", lat: 21.0272581, lng: 105.8447507 },
  { id: 48, name: "Times City", lat: 20.9915475, lng: 105.8681091 },
  { id: 12, name: "Parc Mall", lat: 10.7404475, lng: 106.6787347 },
  {
    id: 13,
    name: "Vincom Center Landmark 81 - Lầu 3",
    lat: 10.7948511,
    lng: 106.7220564,
  },
  {
    id: 14,
    name: "Vincom Mega Mall Thảo Điền - Lầu 3",
    lat: 10.8023676,
    lng: 106.7408201,
  },
  {
    id: 15,
    name: "The Sun Avenue - SAV3",
    lat: 10.784934,
    lng: 106.7469457,
  },
  {
    id: 16,
    name: "Vincom Plaza - Phan Văn Trị",
    lat: 10.8271645,
    lng: 106.6892835,
  },
  {
    id: 17,
    name: "Vincom Plaza - Quang Trung",
    lat: 10.8295734,
    lng: 106.672515,
  },
  {
    id: 18,
    name: "Vincom Plaza - Lê Văn Việt",
    lat: 10.8447924,
    lng: 106.7786574,
  },
  { id: 19, name: "Vista Verde", lat: 10.7773998, lng: 106.7569195 },
  { id: 20, name: "Crescent Mall", lat: 10.7290836, lng: 106.7188731 },
  {
    id: 21,
    name: "Botanica - Phổ Quang",
    lat: 10.8084579,
    lng: 106.6702581,
  },
  {
    id: 22,
    name: "The Everrich Infinity",
    lat: 10.7608262,
    lng: 106.6806679,
  },
  {
    id: 23,
    name: "Hoa Lan - Phú Nhuận",
    lat: 10.7976356,
    lng: 106.6888018,
  },
  { id: 24, name: "Võ Thị Sáu", lat: 10.7883849, lng: 106.6922183 },
  {
    id: 25,
    name: "MVillage - Trương Định",
    lat: 10.7766859,
    lng: 106.6912394,
  },
  { id: 26, name: "AEON MALL TÂN PHÚ", lat: 10.8016988, lng: 106.6175257 },
  {
    id: 27,
    name: "Riviera Point - Quận 7",
    lat: 10.7321115,
    lng: 106.7291998,
  },
  {
    id: 28,
    name: "The Symphony - Midtown M6",
    lat: 10.7235497,
    lng: 106.7269112,
  },
  {
    id: 29,
    name: "Estella Height - Thủ Đức",
    lat: 10.7236418,
    lng: 106.6857114,
  },
  { id: 30, name: "SC VivoCity", lat: 10.7298577, lng: 106.7032856 },
  { id: 31, name: "AEON MALL Bình Tân", lat: 10.7427958, lng: 106.6119311 },
  {
    id: 32,
    name: "NOWZONE Fashion Mall",
    lat: 10.7627989,
    lng: 106.6830862,
  },
  { id: 33, name: "Saigon Centre", lat: 10.7731031, lng: 106.70105 },
  {
    id: 34,
    name: "1B Sương Nguyệt Ánh",
    lat: 10.7728936,
    lng: 106.6902668,
  },
  { id: 35, name: "MVillage - Thi Sách", lat: 10.772925, lng: 106.6799671 },
  { id: 36, name: "The Senator Building", lat: 10.803266, lng: 106.73156 },
  {
    id: 37,
    name: "MVillage - Nguyễn Du",
    lat: 10.772451,
    lng: 106.6929858,
  },
  { id: 38, name: "Vincom 3/2 - L4-03", lat: 10.7724928, lng: 106.6739314 },
  {
    id: 39,
    name: "Face Wash Fox - Marina",
    lat: 10.7822582,
    lng: 106.7076248,
  },
  { id: 40, name: "Lumiere", lat: 10.7901009, lng: 106.7286843 },
  { id: 45, name: "Đảo Kim Cương", lat: 10.789501, lng: 106.7380661 },
  { id: 46, name: "Vincom Saigonres", lat: 10.8057883, lng: 106.7042199 },
  { id: 47, name: "Saigon Pearl", lat: 10.7904901, lng: 106.7192558 },
  { id: 41, name: "177 Trần Phú", lat: 16.066422, lng: 108.2238567 },
  {
    id: 42,
    name: "Joi Boutique Bãi Trước",
    lat: 10.3455038,
    lng: 107.0769746,
  },
  { id: 43, name: "Hạ Long - Vũng Tàu", lat: 10.3399596, lng: 107.072538 },
  {
    id: 44,
    name: "Gold Coast Nha Trang",
    lat: 12.2481451,
    lng: 109.1948614,
  },
  {
    id: 45,
    name: "Vincom Mega Mall Grand Park",
    lat: 10.843316754323345, 
    lng: 106.84251074622574,
  },
  {
    id: 46,
    name: "Aeon Mall Hải Phòng",
    lat: 20.83207391333833, 
    lng: 106.68256693948133,
  },
];

type VoucherOption = {
  id: string;
  service: string;
  discountedPrice: number;
  originalPrice: number;
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("vi-VN").format(value) + "đ";

const getVoucherPriceLine = (voucher: VoucherOption) =>
  `${voucher.service}  trị giá ${formatCurrency(voucher.discountedPrice)}`;

const vouchers: VoucherOption[] = [
  {
    id: "dichvu-2",
    service: "Dịch vụ 2 - Làm sạch sâu",
    discountedPrice: 440000,
    originalPrice: 489000,
  },
  {
    id: "combo-1",
    service: "Combo 1 - Làm sạch sâu – Cấp ẩm",
    discountedPrice: 662000,
    originalPrice: 779000,
  },
  // {
  //   id: "combo-8",
  //   service: "Dịch vụ Làm sạch sâu – Làm dịu & chăm sóc da nhạy cảm",
  //   discountedPrice: 615000,
  //   originalPrice: 769000,
  // },
  // {
  //   id: "combo-7",
  //   service: "Dịch vụ Làm sạch sâu & Chăm sóc da mụn",
  //   discountedPrice: 539000,
  //   originalPrice: 809000,
  // },
  // {
  //   id: "combo-cs1",
  //   service: "Dịch vụ Meso Tế bào gốc DNA cá hồi thế hệ mới",
  //   discountedPrice: 999000,
  //   originalPrice: 1490000,
  // },
];

export function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    notes: "",
    branch: "",
    voucher: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [locationError, setLocationError] = useState("");
  const [isLocating, setIsLocating] = useState(false);
  const [hasAutoRequested, setHasAutoRequested] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [isVoucherMenuOpen, setIsVoucherMenuOpen] = useState(false);
  const voucherMenuRef = useRef<HTMLDivElement>(null);

  const branches = useMemo(() => branchesData, []);
  const selectedVoucher = useMemo(
    () => vouchers.find((voucher) => voucher.id === formData.voucher),
    [formData.voucher]
  );

  const handleInputChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    if (!formData.voucher) {
      setIsSubmitting(false);
      setSubmitStatus("error");
      setErrorMessage("Vui lòng chọn voucher ưu đãi.");
      return;
    }

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus("success");
        setFormData({ name: "", phone: "", email: "", notes: "", branch: "", voucher: "" });
      } else {
        setSubmitStatus("error");
        setErrorMessage(result.error || "Có lỗi xảy ra khi gửi thông tin");
      }
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage("Có lỗi xảy ra khi gửi thông tin");
    } finally {
      setIsSubmitting(false);
    }
  };

  const haversineKm = (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number => {
    const toRad = (deg: number) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const sortedBranches = useMemo<SortedBranch[]>(() => {
    if (!userLocation) return branches.map((b) => ({ ...b } as SortedBranch));
    return [...branches]
      .map((b) => ({
        ...b,
        distanceKm: haversineKm(userLocation.lat, userLocation.lng, b.lat, b.lng),
      }))
      .sort((a, b) => a.distanceKm! - b.distanceKm!);
  }, [userLocation, branches]);

  const formatKm = (km: number) => `${km.toFixed(km < 10 ? 1 : 0)} km`;

  const locateAndSort = useCallback(() => {
    if (isLocating) return;
    setLocationError("");
    setIsLocating(true);

    if (!navigator.geolocation) {
      setLocationError("Thiết bị không hỗ trợ định vị.");
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setUserLocation({ lat: latitude, lng: longitude });

        const nearest = [...branches]
          .map((b) => ({
            b,
            d: haversineKm(latitude, longitude, b.lat, b.lng),
          }))
          .sort((x, y) => x.d - y.d)[0]?.b;

        if (nearest && !formData.branch) {
          setFormData((prev) => ({ ...prev, branch: nearest.name }));
        }
      },
      (err) => {
        setLocationError("Không thể lấy vị trí: " + err.message);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );

    setTimeout(() => setIsLocating(false), 1200);
  }, [branches, formData.branch, isLocating]);

  useEffect(() => {
    if (hasAutoRequested) return;
    setHasAutoRequested(true);

    if (typeof navigator !== "undefined" && (navigator as any).permissions?.query) {
      (navigator as any).permissions
        .query({ name: "geolocation" as PermissionName })
        .then((status: PermissionStatus) => {
          if (status.state === "granted" || status.state === "prompt") {
            setTimeout(() => locateAndSort(), 300);
          }
        })
        .catch(() => {
          setTimeout(() => locateAndSort(), 300);
        });
    } else {
      setTimeout(() => locateAndSort(), 300);
    }
  }, [hasAutoRequested, locateAndSort]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isVoucherMenuOpen &&
        voucherMenuRef.current &&
        !voucherMenuRef.current.contains(event.target as Node)
      ) {
        setIsVoucherMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsVoucherMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isVoucherMenuOpen]);

  return (
    <section
      id="booking"
      className="pt-0 pb-12 sm:pb-16 lg:py-20 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: "url('/Background1.png')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-7xl mx-auto flex justify-center items-center">


        <div className="grid grid-cols-1 gap-8 lg:gap-12 items-center justify-center w-full">
          <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-6 sm:p-8 max-w-xl w-full mx-auto">
            <div className="text-center mb-6 sm:mb-8">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Calendar className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                Đặt lịch tư vấn miễn phí
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Điền thông tin để nhận tư vấn từ chuyên gia
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Họ và tên *
                  </label>
                  <input
                    ref={nameInputRef}
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border bg-[#fce7f4] text-[black] border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    placeholder="Nhập họ và tên"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Số điện thoại *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border bg-[#fce7f4] text-[black] border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    placeholder="Nhập số điện thoại"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#fce7f4] border text-[black] border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  placeholder="Nhập email"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Chi nhánh gần nhất
                  </label>
                  <button
                    type="button"
                    onClick={locateAndSort}
                    className="text-sm text-sky-700 hover:text-sky-900 underline"
                  >
                    Dò vị trí để gợi ý
                  </button>
                </div>
                <select
                  name="branch"
                  value={formData.branch}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#fce7f4] border text-[black] border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                >
                  <option value="">Chọn chi nhánh</option>
                  {sortedBranches.map((b) => (
                    <option key={b.id} value={b.name}>
                      {b.name}
                      {userLocation && typeof b.distanceKm === "number"
                        ? ` — ${formatKm(b.distanceKm)}`
                        : ""}
                    </option>
                  ))}
                </select>
                {locationError && (
                  <p className="mt-1 text-sm text-red-600">{locationError}</p>
                )}
              </div>

              <div ref={voucherMenuRef}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Voucher ưu đãi <span className="text-xs text-red-500">(bắt buộc)</span>
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsVoucherMenuOpen((prev) => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={isVoucherMenuOpen}
                    className="w-full px-4 py-3 bg-[#fce7f4] border text-[black] border-gray-300 rounded-lg text-left focus:ring-2 focus:ring-pink-500 focus:border-transparent flex items-center justify-between"
                  >
                    <span className="text-sm leading-tight">
                      {selectedVoucher ? (
                          <span className="flex items-baseline gap-2">
                            <span className="flex-1 min-w-0">
                              {getVoucherPriceLine(selectedVoucher)}
                            </span>
                            <span className="text-xs text-gray-500 line-through whitespace-nowrap">
                              ({formatCurrency(selectedVoucher.originalPrice)})
                            </span>
                          </span>
                      ) : (
                        "Chọn voucher (bắt buộc)"
                      )}
                    </span>
                    <span className="text-sm text-gray-500">
                      {isVoucherMenuOpen ? "▲" : "▼"}
                    </span>
                  </button>
                  {isVoucherMenuOpen && (
                    <ul
                      role="listbox"
                      className="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-2xl border border-gray-200 bg-white shadow-lg"
                    >
                      {vouchers.map((voucher) => {
                        const isSelected = formData.voucher === voucher.id;
                        return (
                          <li key={voucher.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, voucher: voucher.id }));
                        setIsVoucherMenuOpen(false);
                      }}
                      className={`w-full px-4 py-3 text-sm text-gray-900 transition text-left ${
                        isSelected ? "bg-sky-50 text-sky-900" : "hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="flex-1 min-w-0">
                          {getVoucherPriceLine(voucher)}
                        </span>
                        <span className="text-xs text-gray-500 line-through whitespace-nowrap">
                          ({formatCurrency(voucher.originalPrice)})
                        </span>
                      </div>
                    </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
                <p className="mt-1 text-xs text-red-600">Vui lòng chọn voucher ưu đãi để hoàn thành đăng ký.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ghi chú
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 bg-[#fce7f4] text-[black] py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  placeholder="Mô tả tình trạng da hoặc yêu cầu đặc biệt..."
                />
              </div>

              {submitStatus === "success" && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg text-sm sm:text-base">
                  ✅ Thông tin đã được gửi thành công! Chúng tôi sẽ liên hệ lại
                  với bạn sớm nhất.
                </div>
              )}

              {submitStatus === "error" && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-sm sm:text-base">
                  ❌ {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 sm:py-4 rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all font-semibold text-base sm:text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting
                  ? "Đang gửi..."
                  : "Đặt lịch ngay - Miễn phí tư vấn"}
              </button>
            </form>
          </div>


        </div>
      </div>
    </section>
  );
}
