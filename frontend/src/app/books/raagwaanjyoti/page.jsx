import { BookDetail, bookMetadata } from "@/components/portfolio/book-detail";
import { books } from "@/lib/book-data";

const book = books[1];
export const metadata = bookMetadata(book);
export default function RaagwaanjyotiPage() { return <BookDetail book={book} />; }
