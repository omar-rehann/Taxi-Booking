import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { JSX } from "react/jsx-runtime";
import DeleteButton from "./DeleteButton";

// امنع الصفحة من الـ prerender وقت الـ build
export const dynamic = "force-dynamic";

async function History(){
  let final: any[] = [];

  try {
    const result = await fetch("http://localhost:1337/api/taxibookings", {
      cache: "no-store",
    });

    if (result.ok) {
      const test = await result.json();
      final = test.data ?? [];
    }
  } catch (error) {
    console.log("Could not fetch bookings:", error);
  }

  async function cancel(documentId: number): Promise<number> {
    const response = await fetch(
      `http://localhost:1337/api/taxibookings/${documentId}`,
      {
        method: "DELETE",
      }
    );
    return documentId;
  }

  return (
    <div className="tableshow bg-gray-200 m-4 p-4 rounded">
      <Table>
        <TableCaption>A list of your Taxi Booking</TableCaption>
        <TableHeader className="text-center">
          <TableRow>
            <TableHead className="w-[100px] text-center">#</TableHead>
            <TableHead className="text-center">To</TableHead>
            <TableHead className="text-center">From</TableHead>
            <TableHead className="text-center">Type Car</TableHead>
            <TableHead className="text-center">Payment</TableHead>
            <TableHead className="text-center">Time</TableHead>
            <TableHead className="text-center">Date</TableHead>
            <TableHead className="text-center">Cancel Booking</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="text-center">
          {final.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center py-6">
                No bookings found.
              </TableCell>
            </TableRow>
          ) : (
            final.map((invoice: any, index: number): JSX.Element => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium">{index}</TableCell>
                <TableCell>{invoice.to}</TableCell>
                <TableCell>{invoice.from}</TableCell>
                <TableCell>{invoice.typecar}</TableCell>
                <TableCell>{invoice.typepayment}</TableCell>
                <TableCell>{invoice.time}</TableCell>
                <TableCell>{invoice.date}</TableCell>
                <TableCell>
                  <DeleteButton documentId={invoice.documentId} />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
export default History