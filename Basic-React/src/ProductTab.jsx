import Product from "./Product.jsx";

function ProductTab() {
    return (
        <div className="product-tab">
            <Product title="Phone" price={79999} />
            <Product title="laptop" price={1899} />
            <Product title="book" price={200.99} />
        </div>
    );
}

export default ProductTab;