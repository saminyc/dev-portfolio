
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function Home() {
  const greet: string = "Hello I'm, ";
  const name: string = "Samin";
  const role: string = "Software Developer";

  return (
    <main>
      <h1>{greet} {name}</h1>
      <p>{role}</p>

      <Button>
        <Download />
        Download Resume
      </Button>
    </main>
  );
}
