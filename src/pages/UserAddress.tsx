import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useWizard } from "../state/WizardContext";
import styles from "../styles/form.module.css";

const schema = z.object({
  city: z.string().min(1, "City is required").max(60),
  zip: z.string().min(3, "ZIP/Postal code is required").max(12),
  country: z.string().min(1, "Country is required").max(56),
});
type FormValues = z.infer<typeof schema>;

export default function UserAddress() {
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
      city: state.address?.city ?? "",
      zip: state.address?.zip ?? "",
      country: state.address?.country ?? "",
    },
  });

  useEffect(() => setNextEnabled(isValid), [isValid, setNextEnabled]);

  const onSubmit = (data: FormValues) => {
    dispatch({ type: "SAVE_ADDRESS", payload: data });
    navigate("/summary");
  };

  useEffect(() => {
    registerNext(() => handleSubmit(onSubmit)());
    return () => registerNext(null);
  }, [handleSubmit, registerNext]);

  return (
    <div className={styles.formCard}>
      <h2>Step 2 — Address</h2>
      <div className={styles.grid}>
        <div className={styles.row}>
          <label htmlFor="city">City</label>
          <input id="city" {...register("city")} placeholder="Berlin" />
          {errors.city && <div className={styles.error}>{errors.city.message}</div>}
        </div>

        <div className={styles.row}>
          <label htmlFor="zip">ZIP / Postal code</label>
          <input id="zip" {...register("zip")} placeholder="10115" />
          {errors.zip && <div className={styles.error}>{errors.zip.message}</div>}
        </div>

        <div className={styles.row}>
          <label htmlFor="country">Country</label>
          <input id="country" {...register("country")} placeholder="Germany" />
          {errors.country && <div className={styles.error}>{errors.country.message}</div>}
        </div>
      </div>
    </div>
  );
}
