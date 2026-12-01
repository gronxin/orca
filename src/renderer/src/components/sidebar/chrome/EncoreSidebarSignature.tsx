import { useTranslate } from '../../../i18n/use-translate'

export function EncoreSidebarSignature(): React.JSX.Element {
  const t = useTranslate()
  return (
    <div className="encore-sidebar-signature" aria-hidden="true">
      <div className="encore-sidebar-wordmark font-sans text-lg font-black italic">
        {t('components.sidebar.encoreSignature', 'ENCORE / 安可')}
      </div>
      <svg className="encore-sidebar-spectrum" viewBox="0 0 180 44" fill="currentColor">
        <path d="M0 40V32h6v8Zm10 0V20h6v20Zm10 0V10h6v30Zm10 0V26h6v14Zm10 0V2h6v38Zm10 0V18h6v22Zm10 0V6h6v34Zm10 0V28h6v12Zm10 0V16h6v24Zm10 0V8h6v32Zm10 0V24h6v16Zm10 0V4h6v36Zm10 0V14h6v26Zm10 0V30h6v10Zm10 0V18h6v22Zm10 0V8h6v32Zm10 0V24h6v16Zm10 0V32h6v8Z" />
        <path className="encore-spectrum-violet" d="M0 44V40h176v4Z" />
        <path
          className="encore-spectrum-slits"
          d="M0 6h180M0 12h180M0 18h180M0 24h180M0 30h180M0 36h180"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </div>
  )
}
