"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Loader2, ArrowLeft } from "lucide-react";
import { getProjectById } from "@/service/project.service";
import { ProjectDetailContent } from "@/components/pages/project-detail-content";
import { Button } from "@/components/ui/button";

export default function ProjectDetailPage() {
  const params = useParams();
  const id = params?.id;
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getProjectById(id)
      .then((data) => {
        if (data?.success) {
          setProject(data.project || data.data || null);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch project details:", err);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="size-10 animate-spin text-navy/50" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h2 className="font-serif text-2xl font-bold text-navy">
          Program Not Found
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The requested program could not be loaded or no longer exists.
        </p>
        <Button asChild className="mt-6 rounded-xl bg-navy text-white">
          <Link href="/projects">
            <ArrowLeft className="mr-2 size-4" /> Back to Programs
          </Link>
        </Button>
      </div>
    );
  }

  return <ProjectDetailContent project={project} />;
}
