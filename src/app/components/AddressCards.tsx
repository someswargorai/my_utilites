"use client";

import { useFormContext } from "react-hook-form";

export const AddressCards = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <input {...register("name")} placeholder="Name" />
      {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
    </div>
  );
};
