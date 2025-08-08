// app/api/products/route.js
import { Product } from "@/models/Product";
import { dbConnect } from "@/lib/db_connect";

export async function GET() {
  await dbConnect();
  const products = await Product.find();
  return Response.json(products);
}

export async function POST(req) {
  await dbConnect();
  const body = await req.json();
  const product = await Product.create(body);
  return Response.json(product);
}
