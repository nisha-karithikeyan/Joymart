import styles from "./Footer.module.css";


export default function Footer() {
    return (
        <div className={styles.footer}>
            <p>
                Nisha K
                <a
                    href="https://github.com/nisha-karithikeyan"
                    target="_blank"
                    aria-label="Go to the author's GitHub account"
                >
                    <i className="fab fa-github"></i>
                </a>
                Github{" "}
            </p>
        </div>
    );
}
