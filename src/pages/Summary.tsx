import { Link } from "react-router-dom";
import { useWizard } from "../state/WizardContext";
import styles from "../styles/form.module.css";

export default function Summary() {
  const { state } = useWizard();
  const user = state.user;
  const address = state.address;

  return (
    <div className={styles.formCard}>
      <h2>Step 3 — Summary</h2>

      <div className={styles.grid}>
        <section>
          <h3>Personal</h3>
          <p><strong>First name:</strong> {user?.firstName ?? "—"}</p>
          <p><strong>Last name:</strong> {user?.lastName ?? "—"}</p>
          <p><strong>Age:</strong> {user?.age ?? "—"}</p>
          <Link to="/user-data">Edit personal info</Link>
        </section>

        <section>
          <h3>Address</h3>
          <p><strong>City:</strong> {address?.city ?? "—"}</p>
          <p><strong>ZIP:</strong> {address?.zip ?? "—"}</p>
          <p><strong>Country:</strong> {address?.country ?? "—"}</p>
          <Link to="/user-address">Edit address</Link>
        </section>
      </div>
    </div>
  );
}
