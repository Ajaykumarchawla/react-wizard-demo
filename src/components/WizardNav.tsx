import { useLocation, useNavigate } from "react-router-dom";
import { useWizard, useNextInvoker } from "../state/WizardContext";
import styles from "../styles/layout.module.css";

const STEPS = ["/user-data", "/user-address", "/summary"];

export default function WizardNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { nextEnabled } = useWizard();
  const invokeNext = useNextInvoker();

  const idx = Math.max(0, STEPS.indexOf(location.pathname));
  const prevPath = idx > 0 ? STEPS[idx - 1] : null;
  const nextPath = idx < STEPS.length - 1 ? STEPS[idx + 1] : null;

  return (
    <div className={styles.wizardNav}>
      <div />
      <div className={styles.navBtns}>
        {prevPath && (
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={() => navigate(prevPath)}
          >
            ← Back
          </button>
        )}
        {nextPath && (
          <button
            type="button"
            className={styles.btnPrimary}
            disabled={!nextEnabled}
            onClick={() => invokeNext()}
            title={!nextEnabled ? "Complete the form to continue" : ""}
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
}
