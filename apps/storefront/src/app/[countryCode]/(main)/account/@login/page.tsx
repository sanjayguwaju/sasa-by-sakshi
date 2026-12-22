import { Metadata } from "next"

import LoginTemplate from "@modules/account/templates/login-template"

export const metadata: Metadata = {
  title: "Sign In | Sasa by Sakshi",
  description: "Sign in to your Sasa by Sakshi account.",
}

export default function Login() {
  return <LoginTemplate />
}
