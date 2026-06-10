import styles from "./Product.module.scss";
import clsx from "clsx";
import Button from "../Button/Button";
import { useState } from "react";
import ProductImage from "../ProductImage/ProductImage";
import OptionSize from "../OptionSize/OptionSize";
import OptionColor from "../OptionColor/OptionColor";
import ProductForm from "../ProductForm/ProductForm";
import PropTypes from "prop-types";

const Product = (props) => {
  const [currentColor, setCurrentColor] = useState(props.colors[0]);
  const [currentSize, setCurrentSize] = useState(props.sizes[0].name);
  const getPrice = () => {
    const selectedSize = props.sizes.find((size) => size.name === currentSize);

    return props.basePrice + selectedSize.additionalPrice;
  };
  const addToCart = (e) => {
    e.preventDefault();

    console.log({
      product: props.title,
      color: currentColor,
      size: currentSize,
      price: getPrice(),
    });
  };

  return (
    <article className={styles.product}>
      <ProductImage
        name={props.name}
        title={props.title}
        color={currentColor}
      />
      <div>
        <header>
          <h2 className={styles.name}>{props.title}</h2>

          <span className={styles.price}>Price: {getPrice()}$</span>
        </header>
        <ProductForm
          title={props.title}
          price={getPrice()}
          sizes={props.sizes}
          colors={props.colors}
          currentSize={currentSize}
          currentColor={currentColor}
          setCurrentSize={setCurrentSize}
          setCurrentColor={setCurrentColor}
        />
      </div>
    </article>
  );
};
Product.propTypes = {
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  basePrice: PropTypes.number.isRequired,
  colors: PropTypes.arrayOf(PropTypes.string).isRequired,
  sizes: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      additionalPrice: PropTypes.number.isRequired,
    }),
  ).isRequired,
};
export default Product;
