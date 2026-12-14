import { Alert } from '@navikt/ds-react'
import { useTranslation } from 'react-i18next'

export function ForGammel() {
  const { t } = useTranslation()
  return <Alert variant="warning">{t('krav.barnet_for_gammel')}</Alert>
}
