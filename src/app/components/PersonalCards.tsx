"use client";

import { useFormContext } from "react-hook-form";

export const PersonalCards = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <input {...register("address")} placeholder="address" />
      {errors.address && <p style={{ color: "red" }}>{errors.address.message}</p>}
    </div>
  );
};
