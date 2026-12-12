const produtos = [
  { id: 1, title: 'Caneca do programador', price: 39.9, image: '/imagens/caneca.jpg' },
  { id: 2, title: 'Camiseta dev', price: 59.9, image: '/imagens/camiseta.png' }
];

export function GET() {
  return Response.json(produtos);
}
