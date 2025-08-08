import products from "@/utils/mock_data";

const ProductById = ({params}) => {
  const { id } = params;
  console.log(id)
  const filtered_products = products.filter((product) => product.id === id);
  const product = filtered_products[0];
  console.log(product)

  return (
    <div>
      <h1>Product Details</h1>
      <p>{product?.name}</p>
      <h2>{product?.description}</h2>
      <p>{product?.category}</p>
    </div>
  );
};

export default ProductById;
