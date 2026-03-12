import styles from './banner.module.css';

export default function Banner() {
    return (
        <div className={styles.banner}>
            <img
                src="https://images.unsplash.com/photo-1503428593586-e225b39bddfe"
                alt="banner"
                className={styles.image}
            />
            <h1 className={styles.title}>
                where every event finds its venue
            </h1>
            <p className={styles.subtitle}>
                Finding the perfect venue has never been easier. Whether it's a wedding, coporate event, or we connecting people to the perfect place.
            </p>
        </div>
    );
}