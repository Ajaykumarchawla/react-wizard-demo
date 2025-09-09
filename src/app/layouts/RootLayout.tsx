import { Outlet } from "react-router-dom";
import styles from "../../styles/layout.module.css";
import { WizardProvider } from "../../state/WizardContext";
import WizardNav from "../../components/WizardNav";

export default function RootLayout() {
  return (
    <WizardProvider>
      <div className={styles.shell}>
        <header className={styles.header}>
          <h1 className={styles.title}>User Onboarding Demo</h1>
        </header>
        <main className={styles.main}>
          <Outlet />
        </main>
        <WizardNav />
      </div>
    </WizardProvider>
  );
}
