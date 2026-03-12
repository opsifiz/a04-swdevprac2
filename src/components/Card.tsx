import styles from './card.module.css';

export default function Card() {
    return (
        <div className={styles.card}>
        <img
            src="https://images.unsplash.com/photo-1511578314322-379afb476865"
            alt="venue"
            className={styles.image}
        />

        <div className={styles.content}>
            <h2>Grand Celebration Hall</h2>
            <p>A perfect venue for weddings, conferences and celebrations.</p>
        </div>
        </div>
    );
}