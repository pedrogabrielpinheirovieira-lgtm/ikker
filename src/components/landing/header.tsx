import Image from 'next/image';

export function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-20 bg-transparent">
      <div className="container mx-auto flex h-24 items-center justify-center px-4 md:px-6">
        <Image 
          src="https://i.imgur.com/qBrtDDH.png"
          alt="Night Guardian Logo"
          width={180}
          height={40}
          className="object-contain mix-blend-multiply dark:mix-blend-normal"
          priority
        />
      </div>
    </header>
  );
}
