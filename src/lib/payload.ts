import { getPayload } from 'payload'
import config from '@payload-config'

type Payload = Awaited<ReturnType<typeof getPayload>>

let cachedPayload: Payload | null = null

export async function getPayloadClient(): Promise<Payload> {
  if (cachedPayload) {
    return cachedPayload
  }

  try {
    cachedPayload = await getPayload({ config })
    return cachedPayload
  } catch (error) {
    cachedPayload = null
    throw new Error(
      `Failed to initialize Payload client: ${error instanceof Error ? error.message : 'Unknown error'}`,
    )
  }
}

export function resetPayloadClient(): void {
  cachedPayload = null
}

export type PayloadInstance = Payload
