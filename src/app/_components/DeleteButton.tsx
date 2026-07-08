"use client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function DeleteButton({
  documentId,
}: {
  documentId: number;
}) {
  const router = useRouter();

  const handleDelete = async () => {
    const response = await fetch(
      `http://localhost:1337/api/taxibookings/${documentId}`,
      {
        method: "DELETE",
      }
    );

    if (response.ok) {
      toast.success("Booking deleted");
      router.refresh(); 
    } else {
      toast.error("Delete failed");
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="bg-red-600 cursor-pointer p-2 rounded hover:bg-red-500 text-white"
    >
      Cancel Booking
    </button>
  );
}