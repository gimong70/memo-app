import { getServerSession } from "next-auth"
import { authConfig } from "./auth-config"

export async function getSession() {
  return await getServerSession(authConfig)
}

