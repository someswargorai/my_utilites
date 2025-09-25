"use client";

import { useForm, FormProvider } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { AddressCards } from "../components/AddressCards";
import { PersonalCards } from "../components/PersonalCards";
import { fullSchema } from "../schema/yupSchema";

function page() {
const methods = useForm({
  resolver: yupResolver(fullSchema),
  mode: "onChange",
  defaultValues: {
    name: '',
    address: '',
  },
});


  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <AddressCards />
        <PersonalCards />
        <button type="submit">Submit All</button>
      </form>
    </FormProvider>
  );
}

export default page;
