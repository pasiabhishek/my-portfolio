import { BookDetail, bookMetadata } from "@/components/portfolio/book-detail";
import { books } from "@/lib/book-data";

const book = books[0];
export const metadata = bookMetadata(book);
export default function LekhPage() { return <BookDetail book={book} />; }
