import HandleButton from "../components/HandleButton";
import Template from "../components/Template";

export default function TelaInicial() {
  return (
    <Template w_image="h-[386px]" l_top={10}>
      <>
        <h1 className="text-2xl font-bold text-center">
          Seja muito bem-vindo (a)
          <br />
          ao <b>SBrT 2025</b>
        </h1>
        <HandleButton
          color_bg="#f1f1f1ff"
          color_text="#333333"
          width="64"
          text="Clique aqui para iniciar"
          link="/digitar_email"
        />
      </>
    </Template>
  );
}
