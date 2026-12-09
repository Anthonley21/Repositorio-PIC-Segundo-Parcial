import { useState } from "react";
import Header from "./components/Header.jsx";
import Menu from "./components/Menu.jsx";
import MenuItem from "./components/MenuItem.jsx";
import Footer from "./components/Footer.jsx";
import StockFilter from "./components/StockFilter.jsx";

import { initialMenuItems } from "./data/menuItems.js";

const App = () => {
  const [menuItems, setMenuItems] = useState(initialMenuItems);

  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const handleSoldOut = (id) => {
    setMenuItems((currentItems) => ({
      ...currentItems,
      [id]: {
        ...currentItems[id],
        inStock: false,
      },
    }));
  };

  const item = Object.values(menuItems);
  const available = item.filter((item) => item.inStock).length;
  const total = item.length;


  //filtra los sabores disponibles
  const visibleItems = onlyAvailable ? item.filter((item) => item.inStock) : item;


  return (
    <>
      <main>
        <Header available={available} total={total} />
        <StockFilter
          checked={onlyAvailable}
          onChange={setOnlyAvailable}
        />
        <Menu>
          {visibleItems.map((item) => (
            <MenuItem key={item.id} menuItem={item} onSoldOut={handleSoldOut}/>
          ))}
          {visibleItems.length === 0 && (
            <p>No hay sabores disponibles</p>
          )}
        </Menu>
      </main>
      <Footer />
    </>
  );
};

export default App;