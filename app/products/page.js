// app/products/page.js
export default async function ProductsPage() {
  const res = await fetch('http://localhost:3000/api/products');
  const products = await res.json();

  return (
    <div>
      <h1>All Products</h1>
      {products.map((p) => (
        <div key={p._id}>
          <h2>{p.name}</h2>
          <p>{p.description}</p>
        </div>
      ))}
    </div>
  );
}
