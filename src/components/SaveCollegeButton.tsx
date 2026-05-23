"use client";

import axios from "axios";

interface Props {
  collegeId: string;
}

export default function SaveCollegeButton({
  collegeId,
}: Props) {
  const saveCollege = async () => {
    await axios.post("/api/save-college", {
      userId: "demo-user",
      collegeId,
    });

    alert("College saved!");
  };

  return (
    <button
      onClick={saveCollege}
      className="bg-green-600 text-white px-4 py-2 rounded"
    >
      Save College
    </button>
  );
}