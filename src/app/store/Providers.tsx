"use client";

import { store } from "./Store";
import { Provider } from 'react-redux';

export default function Providers({
  children,
}: {
  children: Readonly<React.ReactNode>;
}) {
  return <Provider store={store}>{ children }</Provider>
}
