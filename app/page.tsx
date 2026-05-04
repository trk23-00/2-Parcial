import Image from "next/image";
import Description from "@/components/Description";

export default function Home() {
  return (
    <main>
      <Description
      imagen="/image1.png"
      ialt="imagen ejercicio"
      ejercicio="Puxada frontal"
      e_description="3 séries x 12 repetições"
      />
    </main>
  );
}
