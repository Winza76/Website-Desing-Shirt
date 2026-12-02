import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";

async function RedirectToLogin(): Promise<null> {
  await connection();
  redirect("/Website-Desing-Shirt/login");
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <RedirectToLogin />
    </Suspense>
  );
}