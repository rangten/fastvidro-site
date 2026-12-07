import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/box-incolor/$bairro")({
  beforeLoad: ({ params }) => {
    // URLs com "$" (variável de rota literal) não redirecionam para nada.
    if (params.bairro.includes("$")) throw notFound();
    throw redirect({
      to: "/servicos/$bairro",
      params: { bairro: params.bairro },
      statusCode: 301,
      replace: true,
    });
  },
});
