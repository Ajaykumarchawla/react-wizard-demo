import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useWizard } from "../state/WizardContext";
import styles from "../styles/form.module.css";

const schema = z.object({
  firstName: z.string().min(1, "First name is required").max(50),
  lastName: z.string().min(1, "Last name is required").max(50),
  age: z.coerce.number().int("Age must be an integer").min(1, "Enter a valid age").max(120, "Too high"),
});
type FormValues = z.infer<typeof schema>;

export default function UserData() {
  const navigate = useNavigate();
  const { state, dispatch, setNextEnabled, registerNext } = useWizard();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormValues>({
    mode: "onChange",
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: state.user?.firstName ?? "",
      lastName: state.user?.lastName ?? "",
      // RHF + z.coerce handles string->number conversion
      age: (state.user?.age as any) ?? "",
    },
  });

  useEffect(() => setNextEnabled(isValid), [isValid, setNextEnabled]);

  const onSubmit = (data: FormValues) => {
    dispatch({ type: "SAVE_USER", payload: data });
    navigate("/user-address");
  };

  useEffect(() => {
    // Let global Next button submit this form
    registerNext(() => handleSubmit(onSubmit)());
    return () => registerNext(null);
  }, [handleSubmit, registerNext]);

  return (
    <div className={styles.formCard}>
      <h2>Step 1 — Your Details</h2>
      <div className={styles.grid}>
        <div className={styles.row}>
          <label htmlFor="firstName">First name</label>
          <input id="firstName" {...register("firstName")} placeholder="Ada" />
          {errors.firstName && <div className={styles.error}>{errors.firstName.message}</div>}
        </div>

        <div className={styles.row}>
          <label htmlFor="lastName">Last name</label>
          <input id="lastName" {...register("lastName")} placeholder="Lovelace" />
          {errors.lastName && <div className={styles.error}>{errors.lastName.message}</div>}
        </div>

        <div className={styles.row}>
          <label htmlFor="age">Age</label>
          <input id="age" type="number" inputMode="numeric" {...register("age")} placeholder="32" />
          {errors.age && <div className={styles.error}>{errors.age.message}</div>}
        </div>
      </div>
    </div>
  );
}
