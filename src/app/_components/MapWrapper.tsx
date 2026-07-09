"use client";
import dynamic from "next/dynamic";

const Mapping = dynamic(() => import("./mapping"), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});

export default Mapping;