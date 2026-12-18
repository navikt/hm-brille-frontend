import { useState } from 'react'
import { useErrorHandler } from 'react-error-boundary'
import { http } from './http'
import { Resultat } from './types'

export function usePost<B, T>(
  url: string,
  håndterteStatuser: number[] = []
): { post(body: B): Promise<void>; reset(): void } & Resultat<T> {
  const [[resultat, loading], setResultat] = useState<[Resultat<T>, boolean]>([{}, false])
  // Statuses the caller renders itself are kept out of the error boundary
  useErrorHandler(resultat.error && !håndterteStatuser.includes(resultat.error.status) ? resultat.error : undefined)
  return {
    async post(body) {
      setResultat([{}, true])
      const resultat = await http.post<B, T>(url, body)
      setResultat([resultat, false])
    },
    reset() {
      setResultat([{}, false])
    },
    ...resultat,
    loading,
  }
}
