import Image from "next/image";
import Description from "@/components/Description";
import Card from "@/components/card";

export default function Home() {
  return (
    <main>
      <Card
      imagen1="/image1.png"
      ialt1="imagen"
      ejercicio1="Puxada frontal"
      e_description1="3 séries x 12 repetições" 
      imagen2="/image2.png"
      ialt2="imagen"
      ejercicio2="Remada curvada"
      e_description2="3 séries x 12 repetições"
      imagen3="/image3.png"
      ialt3="imagen"
      ejercicio3="Remada unilateral"
      e_description3="3 séries x 12 repetições"
      imagen4="/image4.png"
      ialt4="imagen"
      ejercicio4="Levantamento terra"
      e_description4="3 séries x 12 repetições"
      />

    </main>
  );
}
