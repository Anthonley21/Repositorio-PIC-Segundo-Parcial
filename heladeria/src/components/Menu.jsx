import styles from "./Menu.module.css";

const Menu = ({ children }) => {
    return (
        <section className={styles.menu} aria-labelledby="menu-title">
            <h2 className={styles.title} id="menu-title">Sabores de Hoy</h2>
            <div className={styles.grid}>
                {children}
            </div>
        </section>
    );
};

export default Menu;