import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-centerw-full">
      <main className="flex flex-1 w-full flex-col items-center justify-center bg-white dark:bg-black sm:items-start">
        <div className="w-full text-center max-h-full h-full">main content</div>
      </main>
    </div>
  );
}
