import Microphone from "@/components/Microphone";
import Print from "@/components/Print";
import TeacherWindow from "@/components/TeacherWindow";
import VisitorWindow from "@/components/VisitorWindow";
import Image from "next/image";
import { Cantarell } from "next/font/google";

const cantarell = Cantarell({ subsets: ["latin"], weight: ["700"] });

//data sample
const messages = [
  {
    id: 1,
    origin: "teacher",
    original: "Hello from teacher",
    message: "Hallo van leerkracht",
  },
  {
    id: 2,
    origin: "teacher",
    original: "Hello from teacher 2",
    message: "Hallo van leerkracht 2",
  },
  {
    id: 3,
    origin: "teacher",
    original: "Hello from teacher 3",
    message: "Hallo van leerkracht 3",
  },
  {
    id: 4,
    origin: "teacher",
    original: "Hello from teacher 4",
    message: "Hallo van leerkracht 4",
  },
  {
    id: 5,
    origin: "visitor",
    original: "Hallo van bezoeker",
    message: "Hello from visitor",
  },
  {
    id: 6,
    origin: "visitor",
    original: "Hallo van bezoeker 1",
    message: "Hello from visitor 2",
  },
  {
    id: 7,
    origin: "visitor",
    original: "Hallo van bezoeker 2",
    message: "Hello from visitor 3",
  },
  {
    id: 8,
    origin: "visitor",
    original: "Hallo van bezoeker 3",
    message: "Hello from visitor 4",
  },
];

export default function Home() {
  return (
    <>
      <header className="h-10 fixed top-2 right-0 left-0 text-center font-semibold text-lg flex items-center justify-center">
        <Image
          src="/logo-succesinvest-rounded.png"
          alt="logo"
          width={120}
          height={120}
        />
        <span
          className={`ml-4 font-semibold text-2xl uppercase ${cantarell.className}`}
        >
          Dualtranslate
        </span>
        <Print />
      </header>
      <main className="mt-10 px-2 md:px-8">
        <div className="flex flex-col md:flex-row  justify-between gap-8">
          <TeacherWindow data={messages} />
          <VisitorWindow data={messages} />
        </div>
        <Microphone />
      </main>
    </>
  );
}
