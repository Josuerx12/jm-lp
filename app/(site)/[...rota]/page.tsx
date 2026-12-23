import { notFound } from "next/navigation";

/**
 * Com dois layouts raiz (site e painel) o Next não sabe qual usar em um
 * endereço inexistente. Esta rota mostra o 404 dentro do layout do site.
 */
export default function UnknownRoute() {
  notFound();
}
