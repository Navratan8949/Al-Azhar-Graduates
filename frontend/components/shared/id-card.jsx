"use client";
import { Globe } from "lucide-react";
import { useSiteBranding } from "@/hooks/useSiteBranding";

export function IdCard({ member, user }) {
  const { logo } = useSiteBranding();

  if (!member || !user) return null;

  const photoUrl = member.profileImage?.url || user.profileImage?.url;
  const logoUrl = logo || "/logo.png";

  return (
    <div className="flex justify-center w-full group perspective-1000">
      <div
        id="id-card"
        dir="ltr"
        className="relative w-full max-w-[360px] overflow-hidden rounded-[18px] bg-[#fdfbf4] shadow-[0_20px_50px_rgba(0,0,0,0.18)] border-[3px] border-[#c89d28] transition-transform duration-500"
        style={{ aspectRatio: "2.125 / 3.375" }}
      >
        {/* Subtle Gold & Islamic Pattern Background */}
        <div
          className="absolute inset-0 z-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(#064e3b 1px, transparent 1px)",
            backgroundSize: "10px 10px",
          }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#064e3b]/5 via-transparent to-[#c89d28]/10 pointer-events-none" />

        <div className="relative z-10 flex h-full flex-col justify-between">
          {/* Top Ornamental Header with Official Logo */}
          <div className="relative bg-gradient-to-b from-[#043927] to-[#065239] pt-3 pb-2.5 px-3 text-center text-white border-b-[3px] border-[#d4af37]">
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 0%, #f3e5ab 0%, transparent 70%)",
              }}
            />
            <div className="relative z-10 flex flex-col items-center">
              <div className="size-[64px] rounded-full bg-white p-1 shadow-md border-2 border-[#d4af37] flex items-center justify-center overflow-hidden">
                <img
                  src={logoUrl}
                  alt="Official Logo"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* Organization Titles (Arabic, Urdu, English) */}
          <div className="px-3 pt-2 pb-1 text-center space-y-1">
            <p
              dir="rtl"
              className="text-[14px] font-extrabold text-[#043927] leading-snug"
            >
              المنظمة العالمية لخريجي الأزهر فرع الهند
            </p>
            <div className="mx-auto w-[94%] rounded-full bg-[#043927] border border-[#d4af37] py-1 px-2 shadow-sm">
              <p
                dir="rtl"
                className="text-[13px] font-bold text-[#f7e7a9] leading-snug"
              >
                عالمى رابطہ برائے فضلاء ازہر -انڈیا
              </p>
            </div>
            <p className="text-[11px] font-serif font-extrabold text-[#043927] tracking-tight pt-0.5">
              World Association for Al-Azhar Graduates India.
            </p>

            {/* Member ID Pill */}
            <div className="mx-auto mt-1 w-fit rounded-full bg-gradient-to-r from-[#043927] via-[#065239] to-[#043927] border border-[#d4af37] px-4 py-1 shadow-sm">
              <p className="text-[11.5px] font-extrabold tracking-wide text-white">
                Member ID :{" "}
                <span className="text-[#f7e7a9] font-mono">
                  {member.memberId || "WAAGI-01"}
                </span>
              </p>
            </div>
          </div>

          {/* Main Details (LEFT) + Photo Box (RIGHT) */}
          <div className="px-3 py-2 flex items-stretch gap-2.5 flex-1 min-h-0">
            {/* Left Side: Name, Faculty, Year of Completion, Education Level */}
            <div className="flex-1 min-w-0 flex flex-col justify-center gap-1.5 text-left">
              <div className="flex items-center rounded-lg border border-[#d4af37] bg-white overflow-hidden shadow-xs">
                <span className="bg-[#043927] text-[#f7e7a9] text-[8.5px] font-bold px-2 py-1.5 shrink-0 w-[96px]">
                  Name :
                </span>
                <span className="px-2 py-1 text-[10px] font-bold text-[#043927] truncate">
                  {user.fullName || "N/A"}
                </span>
              </div>

              <div className="flex items-center rounded-lg border border-[#d4af37] bg-white overflow-hidden shadow-xs">
                <span className="bg-[#043927] text-[#f7e7a9] text-[8.5px] font-bold px-2 py-1.5 shrink-0 w-[96px]">
                  Faculty:
                </span>
                <span className="px-2 py-1 text-[10px] font-bold text-[#043927] truncate">
                  {member.faculty || "N/A"}
                </span>
              </div>

              <div className="flex items-center rounded-lg border border-[#d4af37] bg-white overflow-hidden shadow-xs">
                <span className="bg-[#043927] text-[#f7e7a9] text-[8.5px] font-bold px-2 py-1.5 shrink-0 w-[96px]">
                  Year of completion:
                </span>
                <span className="px-2 py-1 text-[10px] font-bold text-[#043927] truncate">
                  {member.graduationYear || "N/A"}
                </span>
              </div>

              <div className="flex items-center rounded-lg border border-[#d4af37] bg-white overflow-hidden shadow-xs">
                <span className="bg-[#043927] text-[#f7e7a9] text-[8.5px] font-bold px-2 py-1.5 shrink-0 w-[96px]">
                  Education level:
                </span>
                <span className="px-2 py-1 text-[10px] font-bold text-[#043927] truncate">
                  {member.degree || "N/A"}
                </span>
              </div>
            </div>

            {/* Right Side: Fixed Photo Place */}
            <div className="w-[96px] shrink-0 flex items-center justify-center">
              <div className="w-full h-[122px] rounded-xl border-2 border-[#c89d28] bg-slate-100 overflow-hidden shadow-inner flex items-center justify-center">
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt={user.fullName || "Member Photo"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-slate-100 text-[#043927]/40 p-2 text-center">
                    <span className="font-serif text-3xl font-bold">
                      {user.fullName?.[0] || "?"}
                    </span>
                    <span className="text-[8px] font-bold uppercase tracking-wider mt-1">
                      Photo
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Membership Type Arabic Strip */}
          <div className="px-3 pb-1.5">
            <div className="mx-auto w-full rounded-full bg-[#043927] border border-[#d4af37] py-1 px-3 text-center shadow-sm">
              <p dir="rtl" className="text-[12px] font-bold text-[#f7e7a9]">
                نوع العضوية : عضو عام
              </p>
            </div>
          </div>

          {/* Footer Strip */}
          <div className="bg-gradient-to-r from-[#043927] via-[#065239] to-[#043927] border-t-2 border-[#d4af37] py-2 px-3 flex items-center justify-center gap-1.5 text-white">
            <Globe className="size-3.5 text-[#f7e7a9] shrink-0" />
            <span className="text-[11px] font-bold tracking-wide text-white">
              www.azhargraduatesindia.org
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
