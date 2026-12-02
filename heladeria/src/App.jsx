import Header from "./components/Header";
import Menu from "./components/Menu";
import MenuItem from "./components/MenuItem";
import Footer from "./components/Footer";
import styles from "./App.module.css";
import { useState } from "react";

const initialMenuItems = {
  1: {
    id: 1,
    iceCream: {
      id: 3,
      name: "Mora silvestre",
      imagePath: "/images/mora.svg",
    },
    price: 1.5,
    description: "Mora de Ambato con un toque de limón",
    inStock: true,
  },
  2: {
    id: 2,
    iceCream: {
      id: 4,
      name: "Chocolate",
      imagePath: "/images/chocolate.svg",
    },
    price: 1.5,
    description: "Rico Chocolate, dame ese trozo de chocolate",
    inStock: true,
  },
  3: {
    id: 3,
    iceCream: {
      id: 5,
      name: "Taxo",
      imagePath: "/images/taxo.svg",
    },
    price: 1.5,
    description: "Taxo, solo para mi",
    inStock: true,
  },
};

const App = () => {
  const [menuItems, setMenuItems] = useState(initialMenuItems);
  const handleSoldOut = (id) => {
    setMenuItems({
      ...menuItems,
      [id]: {...menuItems[id], inStock:false},
    });
  };
  const available = Object.values(menuItems).filter((item)=>item.inStock).length;
  const total = Object.keys(menuItems).length;
  return (
    <>
      <main className={styles.app} available={available} total={total}>
        <Header />
        <Menu>
          <MenuItem menuItem={menuItems[1]} onSoldOut={handleSoldOut}/>
          <MenuItem menuItem={menuItems[2]} onSoldOut={handleSoldOut}/>
          <MenuItem menuItem={menuItems[3]} onSoldOut={handleSoldOut}/>
        </Menu>
        <Footer />
      </main>
    </>
  )
}

export default App;