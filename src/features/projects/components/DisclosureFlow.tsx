import { Icon } from '../../../components/ui/Icon';
import styles from './SelectedWork.module.css';

interface DisclosureFlowProps {
  title: string;
  steps: readonly string[];
  body: string;
}

/** Flow diagram + decision note rendered inside an expandable project drawer. */
export function DisclosureFlow({ title, steps, body }: DisclosureFlowProps) {
  return (
    <div className={styles.disclosureBody}>
      <p className={styles.disclosureTitle}>{title}</p>
      <ol className={styles.flow}>
        {steps.map((step) => (
          <li key={step}>
            <span className={styles.flowStep}>{step}</span>
            <span className={styles.flowArrow} aria-hidden="true">
              <Icon name="arrow-right" size={14} />
            </span>
          </li>
        ))}
      </ol>
      <p className={styles.disclosureText}>{body}</p>
    </div>
  );
}
