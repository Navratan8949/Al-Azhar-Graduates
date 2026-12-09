"use client";
import { Globe } from "lucide-react";
import { useSiteBranding } from "@/hooks/useSiteBranding";

export function IdCard({ member, user }) {
  const { logo } = useSiteBranding();

  if (!member || !user) return null;

  const photoUrl = member.profileImage?.url || user.profileImage?.url;
  const logoUrl = logo || "/logo.png";

  return (
    <div className="flex justify-center w-full">
      <div
        id="id-card"
        dir="ltr"
        className="relative w-full max-w-[380px] overflow-hidden rounded-[20px] bg-[#fdf9ec] shadow-[0_20px_50px_rgba(0,0,0,0.2)] border-[3.5px] border-[#c89d28] flex flex-col justify-between"
        style={{ aspectRatio: "2.125 / 3.375" }}
      >
        {/* Subtle Islamic Dot Pattern */}
        <div
          className="absolute inset-0 z-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#043927 1px, transparent 1px)",
            backgroundSize: "10px 10px",
          }}
        />

        {/* Top Ornamental Header with Mosque Silhouette + Official Logo */}
        <div className="relative z-10 bg-gradient-to-b from-[#043927] via-[#065239] to-[#043927] pt-3.5 pb-4 px-4 border-b-[3px] border-[#d4af37] overflow-hidden">
          {/* Faded Al-Azhar Mosque Backdrop */}
          <img
            src="/al-azhar-cairo.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#043927]/70 via-[#043927]/50 to-[#043927]/85 pointer-events-none" />

          {/* Corner Gold Accents */}
          <div className="absolute top-0 left-0 size-10 border-t-[3px] border-l-[3px] border-[#f3e5ab]/50 rounded-tl-xl pointer-events-none" />
          <div className="absolute top-0 right-0 size-10 border-t-[3px] border-r-[3px] border-[#f3e5ab]/50 rounded-tr-xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center justify-center">
            <div className="size-[86px] rounded-full bg-white p-1.5 shadow-[0_6px_20px_rgba(0,0,0,0.35)] border-[3px] border-[#d4af37] flex items-center justify-center overflow-hidden">
              <img
                src={logoUrl}
                alt="Official Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="mt-1.5 rounded-full bg-[#fdf9ec] border border-[#c89d28] px-3 py-0.5 shadow-sm">
              <p className="text-[9px] font-extrabold tracking-[0.2em] text-[#043927] text-center leading-none">
                EST 2010
              </p>
            </div>
          </div>
        </div>

        {/* Organization Titles (Strictly Centered across all languages) */}
        <div className="relative z-10 px-3.5 pt-2.5 pb-1.5 flex flex-col items-center text-center gap-1.5">
          <p
            dir="rtl"
            className="w-full !text-center text-[15px] font-extrabold text-[#043927] leading-snug"
          >
            المنظمة العالمية لخريجي الأزهر فرع الهند
          </p>

          <div className="w-full rounded-full bg-gradient-to-r from-[#043927] via-[#065a3e] to-[#043927] border-[1.5px] border-[#d4af37] py-1.5 px-3 shadow-sm flex items-center justify-center">
            <p
              dir="rtl"
              className="w-full !text-center text-[14px] font-bold text-[#f7e7a9] leading-snug"
            >
              عالمى رابطہ برائے فضلاء ازہر -انڈیا
            </p>
          </div>

          <p className="w-full !text-center text-[12px] font-serif font-extrabold text-[#043927] tracking-tight pt-0.5">
            World Association for Al-Azhar Graduates India.
          </p>

          {/* Member ID Pill */}
          <div className="mt-0.5 rounded-full bg-gradient-to-r from-[#043927] via-[#065a3e] to-[#043927] border-[1.5px] border-[#d4af37] px-5 py-1.5 shadow-md flex items-center justify-center">
            <p className="!text-center text-[12.5px] font-extrabold tracking-wide text-white leading-none">
              Member ID :{" "}
              <span className="text-[#f7e7a9] font-mono">
                {member.memberId || "WAAGI-01"}
              </span>
            </p>
          </div>
        </div>

        {/* Middle Section: Details on LEFT + Photo on RIGHT */}
        <div className="relative z-10 px-3.5 py-2 flex items-center gap-3 flex-1">
          {/* Left Side: 4 Detail Rows (Centered Labels & Values) */}
          <div className="flex-1 min-w-0 flex flex-col justify-center gap-2">
            <div className="flex items-stretch rounded-xl border-[1.5px] border-[#c89d28] bg-white overflow-hidden shadow-sm">
              <span className="bg-[#043927] text-[#f7e7a9] text-[9.5px] font-bold px-2 py-2 shrink-0 w-[104px] flex items-center justify-center !text-center">
                Name :
              </span>
              <span className="flex-1 min-w-0 px-2 py-2 text-[11px] font-bold text-[#043927] flex items-center justify-center !text-center truncate">
                <span className="truncate">{user.fullName || "N/A"}</span>
              </span>
            </div>

            <div className="flex items-stretch rounded-xl border-[1.5px] border-[#c89d28] bg-white overflow-hidden shadow-sm">
              <span className="bg-[#043927] text-[#f7e7a9] text-[9.5px] font-bold px-2 py-2 shrink-0 w-[104px] flex items-center justify-center !text-center">
                Faculty:
              </span>
              <span className="flex-1 min-w-0 px-2 py-2 text-[11px] font-bold text-[#043927] flex items-center justify-center !text-center truncate">
                <span className="truncate">{member.faculty || "N/A"}</span>
              </span>
            </div>

            <div className="flex items-stretch rounded-xl border-[1.5px] border-[#c89d28] bg-white overflow-hidden shadow-sm">
              <span className="bg-[#043927] text-[#f7e7a9] text-[9px] font-bold px-2 py-2 shrink-0 w-[104px] flex items-center justify-center !text-center leading-tight">
                Year of completion:
              </span>
              <span className="flex-1 min-w-0 px-2 py-2 text-[11px] font-bold text-[#043927] flex items-center justify-center !text-center truncate">
                <span className="truncate">{member.graduationYear || "N/A"}</span>
              </span>
            </div>

            <div className="flex items-stretch rounded-xl border-[1.5px] border-[#c89d28] bg-white overflow-hidden shadow-sm">
              <span className="bg-[#043927] text-[#f7e7a9] text-[9px] font-bold px-2 py-2 shrink-0 w-[104px] flex items-center justify-center !text-center leading-tight">
                Education level:
              </span>
              <span className="flex-1 min-w-0 px-2 py-2 text-[11px] font-bold text-[#043927] flex items-center justify-center !text-center truncate">
                <span className="truncate">{member.degree || "N/A"}</span>
              </span>
            </div>
          </div>

          {/* Right Side: Fixed Photo Box */}
          <div className="w-[108px] shrink-0 flex items-center justify-center">
            <div className="w-full h-[146px] rounded-xl border-[2.5px] border-[#c89d28] bg-white overflow-hidden shadow-md flex items-center justify-center p-0.5">
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt={user.fullName || "Member Photo"}
                  className="h-full w-full object-cover rounded-[9px]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center rounded-[9px] bg-slate-100 text-[#043927]/40 p-2 text-center">
                  <span className="font-serif text-3xl font-bold">
                    {user.fullName?.[0] || "?"}
                  </span>
                  <span className="text-[8.5px] font-bold uppercase tracking-wider mt-1">
                    Photo
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Arabic Membership Type Pill */}
        <div className="relative z-10 px-3.5 pb-2.5">
          <div className="w-full rounded-full bg-gradient-to-r from-[#043927] via-[#065a3e] to-[#043927] border-[1.5px] border-[#d4af37] py-1.5 px-3 shadow-sm flex items-center justify-center">
            <p
              dir="rtl"
              className="w-full !text-center text-[13px] font-bold text-[#f7e7a9] leading-snug"
            >
              نوع العضوية : عضو عام
            </p>
          </div>
        </div>

        {/* Footer Strip */}
        <div className="relative z-10 bg-gradient-to-r from-[#043927] via-[#065239] to-[#043927] border-t-[2.5px] border-[#d4af37] py-2.5 px-4 flex items-center justify-center gap-2 text-white">
          <Globe className="size-4 text-[#f7e7a9] shrink-0" />
          <span className="text-[12px] font-bold tracking-wide text-white text-center">
            www.azhargraduatesindia.org
          </span>
        </div>
      </div>
    </div>
  );
}
