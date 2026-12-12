
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function Home() {
  const name: string = "Your Name";
  const role: string = "Software Developer";

  return (
    <main>
      <h1>Hello, I'm {name}</h1>
      <p>{role}</p>

      <Button>
        <Download />
        Download Resume
      </Button>
    </main>
  );
}
