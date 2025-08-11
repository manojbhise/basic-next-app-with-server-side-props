import React from "react";
import Products from "@/Components/Products";

interface ProductPageProps {
  staticData: string;
}

const ProductPage: React.FC<ProductPageProps> = ({ staticData }) => {
  console.log(staticData);
  return <Products />;
};

export const getServerSideProps = async () => {
  const staticData = "This is static data from getServerSideProps";

  return {
    props: {
      staticData,
    },
  };
};

export default ProductPage;
