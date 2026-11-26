import { businessInfo } from '~/constants/business'

/** Доступ к NAP-данным организации (единый источник — constants/business.ts). */
export function useBusinessInfo() {
  return businessInfo
}
