"use client";

import { useEffect, useState } from "react";

import DJCard from "./DJCard";

import { getDJSetups } from "@/services/djSetupService";

import { DJSetup } from "@/types/djSetup";

export default function DJList() {
  const [djSetups, setDJSetups] =
    useState<DJSetup[]>([]);

  useEffect(() => {
    loadDJSetups();
  }, []);

  const loadDJSetups = async () => {
    const data =
      await getDJSetups();

    setDJSetups(
      data as DJSetup[]
    );
  };

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      {djSetups.map((dj) => (
        <DJCard
          key={dj.firestoreId}
          id={dj.id}
          name={dj.title}
          image={dj.image}
          description={dj.description}
        />
      ))}

    </div>
  );
}