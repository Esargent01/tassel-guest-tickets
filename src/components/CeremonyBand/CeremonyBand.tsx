import styles from "./CeremonyBand.module.css";

export type CeremonyFact = {
  label: string;
  value: string;
};

export type CeremonyBandProps = {
  wordmark?: string;
  title: string;
  facts: CeremonyFact[];
};

export function CeremonyBand({ wordmark = "TASSEL", title, facts }: CeremonyBandProps) {
  return (
    <header className={styles.band}>
      <div className={`page-frame ${styles.content}`}>
        <p className={styles.wordmark}>{wordmark}</p>
        <h1>{title}</h1>
        <dl className={styles.facts}>
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
