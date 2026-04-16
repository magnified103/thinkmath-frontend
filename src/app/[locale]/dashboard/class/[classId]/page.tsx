import React from "react";
import { ClassDetail } from "@/components";

type ClassPageProps = {
  params: Promise<{
    classId: string;
  }>;
};

async function ClassPage({ params }: ClassPageProps) {
  const { classId } = await params;
  return <ClassDetail classId={classId} />;
}

export default ClassPage;
