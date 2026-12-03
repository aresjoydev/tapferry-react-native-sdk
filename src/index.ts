/// TapFerry React Native SDK (v2.0 — 네이티브 브릿지)
///
/// Android(.aar) + iOS(.xcframework) 네이티브 SDK를 통해
/// 딥링크 라우팅, 디퍼드 딥링킹, 이벤트 추적을 제공합니다.
///
/// ```typescript
/// import { TapFerrySDK } from 'tapferry-react-native-sdk';
///
/// await TapFerrySDK.shared.configure('YOUR_API_KEY');
/// TapFerrySDK.shared.onDeepLink((data) => { ... });
/// TapFerrySDK.shared.track('purchase', { revenue: 29900 });
/// ```

export { TapFerrySDK } from './TapFerrySDK';
export type {
  DeepLinkData,
  DeferredError,
  PaymentInitiatedArgs,
  PaymentInitiatedResult,
} from './TapFerrySDK';
