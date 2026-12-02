import styles from "./MenuItem.module.css";

import { useState } from "react";

const formatPrice = (price) => {
  return new  Intl.NumberFormat("es-EC", {
    style: "currency",
    currency: "USD",
  }).format(price);
};

const MenuItem = ({ menuItem }) => {
  const { iceCream, description, price } = menuItem;
  const [isSoldOut, setIsSoldOut] = useState(!menuItem.inStock);

  const handleSoldOut = () => {
    setIsSoldOut(true);
  };

  const cardClass = isSoldOut ? `${styles.card} ${styles.outOfStockCard}` : styles.card;
  const stockClass = `${styles.availability} ${isSoldOut ? styles.soldOut : styles.available}`;
  return (
    <article className={cardClass}>
        <img className={styles.image} src={iceCream.imagePath} alt={iceCream.name} />
        <div className={styles.details}>
          <h3 className={styles.name}>{iceCream.name}</h3>
          <p className={styles.description}>{description}</p>
          <p className={styles.price}>{formatPrice(price)}</p>
          <p className={stockClass}>
            {isSoldOut ? "Agotado" : "Disponible hoy"}
          </p>
        </div>
        <button type="button" className={styles.button} onClick={handleSoldOut} disabled={isSoldOut}>
          Marcar como Agotado
        </button>
    </article>
  );
};

export default MenuItem;