import styles from "../Product/Product.module.scss";
import Button from "../Button/Button";
import OptionSize from "../OptionSize/OptionSize";
import OptionColor from "../OptionColor/OptionColor";
import PropTypes from "prop-types";

const ProductForm = (props) => {
  const addToCart = (e) => {
    e.preventDefault();

    console.log({
      title: props.title,
      price: props.price,
      color: props.currentColor,
      size: props.currentSize,
    });
  };

  return (
    <form onSubmit={addToCart}>
      <OptionSize
        sizes={props.sizes}
        currentSize={props.currentSize}
        setCurrentSize={props.setCurrentSize}
      />

      <OptionColor
        colors={props.colors}
        currentColor={props.currentColor}
        setCurrentColor={props.setCurrentColor}
      />

      <Button className={styles.button} type="submit">
        <span className="fa fa-shopping-cart" />
      </Button>
    </form>
  );
};
ProductForm.propTypes = {
  title: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  sizes: PropTypes.array.isRequired,
  colors: PropTypes.array.isRequired,
  currentSize: PropTypes.string.isRequired,
  currentColor: PropTypes.string.isRequired,
  setCurrentSize: PropTypes.func.isRequired,
  setCurrentColor: PropTypes.func.isRequired,
};
export default ProductForm;
