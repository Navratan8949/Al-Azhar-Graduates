"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";
import * as LucideIcons from "lucide-react";
import { ArrowLeft, ArrowRight, Users, BookOpen } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";

const DEFAULT_SLUGS = [
  "academic-educational-programs",
  "arabic-language-programs",
  "hadith-tafsir-programs",
  "lectures-from-al-azhar-scholars",
  "intellectual-outreach-programs",
  "humanitarian-community-relief",
];

export default function ActivityDetailPage() {
  const { slug } = useParams();
  const { t, isRTL, language } = useLanguage();
  const { data: siteContent } = useSelector((state) => state.siteContent);

  const localizedAreas = [
    {
      slug: DEFAULT_SLUGS[0],
      icon: "GraduationCap",
      title: t("activities.academic_title", "Academic & Educational Programs"),
      desc: t(
        "activities.academic_text",
        "Comprehensive academic and educational programs designed to promote lifelong learning, research, and scholarly development.",
      ),
      image: "/rural-classroom-children-learning-india.png",
    },
    {
      slug: DEFAULT_SLUGS[1],
      icon: "BookOpen",
      title: t("activities.arabic_title", "Arabic Language Programs"),
      desc: t(
        "activities.arabic_text",
        "Conducting specialized workshops, intensive diploma courses, and certificate programs in Arabic language and linguistics.",
      ),
      image: "/al-azhar-cairo.jpg",
    },
    {
      slug: DEFAULT_SLUGS[2],
      icon: "BookMarked",
      title: t("activities.hadith_title", "Hadith & Tafsir Programs"),
      desc: t(
        "activities.hadith_text",
        "Scholarly lectures and study circles focused on Quranic interpretation, prophetic traditions, and jurisprudence.",
      ),
      image: "/login-bg.png",
    },
    {
      slug: DEFAULT_SLUGS[3],
      icon: "Video",
      title: t("activities.lectures_title", "Lectures from Al-Azhar Scholars"),
      desc: t(
        "activities.lectures_text",
        "Online lectures and webinars led by eminent professors and scholars from Al-Azhar University, Cairo.",
      ),
      image: "/women-skill-training-workshop-india.png",
    },
    {
      slug: DEFAULT_SLUGS[4],
      icon: "Users2",
      title: t("activities.outreach_title", "Intellectual & Outreach Programs"),
      desc: t(
        "activities.empowerment_text",
        "Empowering Indian scholars through international academic exposure, seminars, conferences, and youth engagement.",
      ),
      image: "/community-kitchen-serving-food-india.png",
    },
    {
      slug: DEFAULT_SLUGS[5],
      icon: "Heart",
      title: t(
        "activities.humanitarian_title",
        "Humanitarian & Community Relief",
      ),
      desc: t(
        "activities.humanitarian_text",
        "Promoting social solidarity through healthcare drives, support for underserved families, educational scholarships, and community relief.",
      ),
      image: "/tree-plantation-volunteers-india.png",
    },
  ];

  let areas = localizedAreas;
  if (siteContent?.focus_areas?.content) {
    try {
      const parsed = JSON.parse(siteContent.focus_areas.content);
      if (Array.isArray(parsed) && parsed.length > 0) {
        areas = parsed.map((item, idx) => ({
          ...item,
          slug: item.slug || DEFAULT_SLUGS[idx] || `activity-${idx + 1}`,
          title:
            language === "en"
              ? item.title
              : localizedAreas[idx]?.title || item.title,
          desc:
            language === "en"
              ? item.desc
              : localizedAreas[idx]?.desc || item.desc,
          image:
            item.image || localizedAreas[idx]?.image || "/al-azhar-cairo.jpg",
        }));
      }
    } catch (e) {}
  }

  const activity =
    areas.find((a, idx) => a.slug === slug || String(idx) === String(slug)) ||
    areas[0];
  const Icon = LucideIcons[activity?.icon] || BookOpen;

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Hero Banner */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden text-white">
        <div className="absolute inset-0 opacity-25">
          <Image
            src={activity.image}
            alt={activity.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/85 to-navy/70" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <Link
            href="/#activities"
            className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="size-4 rtl-flip" />
            {t("common.back", "Back to Activities")}
          </Link>

          <div className="flex items-center gap-4 mb-5">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-accent text-navy shadow-lg">
              <Icon className="size-7" />
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              {t("nav.our_work", "Programs & Activities")}
            </span>
          </div>

          <h1
            className="font-serif text-3xl sm:text-5xl font-bold leading-tight text-white"
            style={{
              fontFamily: isRTL ? "inherit" : "var(--font-cinzel), serif",
            }}
          >
            {activity.title}
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-5xl px-6 -mt-8 relative z-20">
        <div className="rounded-3xl bg-white p-6 sm:p-10 shadow-xl border border-border/50 space-y-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-100">
            <Image
              src={activity.image}
              alt={activity.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 900px"
            />
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-navy">
              {t("activities.overview", "Program Overview")}
            </h2>
            <p className="text-lg leading-relaxed text-slate-600">
              {activity.desc}
            </p>
            {activity.details && (
              <p className="text-base leading-relaxed text-slate-600 whitespace-pre-line">
                {activity.details}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-4 pt-4 border-t border-border/60">
            <Button
              asChild
              size="lg"
              className="rounded-xl bg-navy text-white hover:bg-navy/90 font-bold"
            >
              <Link href="/membership">
                <Users className="size-4 mr-2" />
                {t("nav.apply_member", "Become a Member")}
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-xl border-navy/20 text-navy hover:bg-navy/5 font-semibold"
            >
              <Link href="/projects">
                {t("activities.all_programs", "View All Programs")}
                <ArrowRight className="size-4 ml-2 rtl-flip" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
