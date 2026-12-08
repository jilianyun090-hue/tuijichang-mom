export interface ConversionEventPayload {
  provider_id: string;
  placement: 'featured' | 'directory' | 'objective';
  page_type: string;
}

/**
 * 隐私安全转化事件记录（仅记录 provider_id、placement、page_type，绝不记录订阅密钥或敏感 URL）
 */
export function trackProviderAction(payload: ConversionEventPayload): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('atlas:conversion', {
      detail: {
        provider_id: payload.provider_id,
        placement: payload.placement,
        page_type: payload.page_type,
      },
    })
  );
}
