import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { JSX } from "react/jsx-runtime";
import DeleteButton from "./DeleteButton";

async function History(){
  // start show all taxi booking
  const result=await fetch("http://localhost:1337/api/taxibookings");
  const test=await result.json();
  const final=test.data
  // start cancel taxi booking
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
          <TableHead  className="text-center">From</TableHead>
          <TableHead  className="text-center">Type Car</TableHead>
          <TableHead  className="text-center">Payment</TableHead>
          <TableHead  className="text-center">Time</TableHead>
          <TableHead  className="text-center">Date</TableHead>
          <TableHead  className="text-center">Cancel Booking</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="text-center">
        {final.map((invoice: any , index:number) : JSX.Element => (
          <TableRow key={invoice.id}>
            <TableCell className="font-medium">{index}</TableCell>
            <TableCell>{invoice.to}</TableCell>
            <TableCell>{invoice.from}</TableCell>
            <TableCell>{invoice.typecar}</TableCell>
            <TableCell>{invoice.typepayment}</TableCell>
            <TableCell>{invoice.time}</TableCell>
            <TableCell>{invoice.date}</TableCell>
            <TableCell>
              <DeleteButton documentId={invoice.documentId}/>
            </TableCell>

           
          </TableRow>
        ))}
      </TableBody>
      
    </Table>

      </div>
    
  )
}
export default History