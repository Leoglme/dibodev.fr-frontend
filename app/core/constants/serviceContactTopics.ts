import { HACKED_WORDPRESS_SERVICE_CONTACT_TOPIC } from '~/core/constants/hackedWordpressService/pageShared'
import { SOFTWARE_INTEGRATION_SERVICE_CONTACT_TOPIC } from '~/core/constants/softwareIntegrationService/pageShared'
import { PRICE_MONITORING_SERVICE_CONTACT_TOPIC } from '~/core/constants/priceMonitoringService/pageShared'
import { AI_AUTOMATION_SERVICE_CONTACT_TOPIC } from '~/core/constants/aiAutomationService/pageShared'
import { AI_AGENT_SERVICE_CONTACT_TOPIC } from '~/core/constants/aiAgentService/pageShared'
import { BUSINESS_DASHBOARD_SERVICE_CONTACT_TOPIC } from '~/core/constants/businessDashboardService/pageShared'
import { MOBILE_APP_SERVICE_CONTACT_TOPIC } from '~/core/constants/mobileAppService/pageShared'
import { MAINTENANCE_SERVICE_CONTACT_TOPIC } from '~/core/constants/maintenanceService/pageShared'
import { WEBSITE_REPAIR_SERVICE_CONTACT_TOPIC } from '~/core/constants/websiteRepairService/pageShared'
import { EMAIL_DELIVERABILITY_SERVICE_CONTACT_TOPIC } from '~/core/constants/emailDeliverabilityService/pageShared'
import { PRICING_PAGE_CONTACT_TOPIC } from '~/core/constants/pricingPage/pageShared'

/** Translation key of the prefilled contact message, for each `?topic=` sent by a service page. */
export const SERVICE_CONTACT_MESSAGE_KEYS_BY_TOPIC: Record<string, string> = {
  [HACKED_WORDPRESS_SERVICE_CONTACT_TOPIC]: 'contact.form.hackedWordpress.message',
  [SOFTWARE_INTEGRATION_SERVICE_CONTACT_TOPIC]: 'contact.form.softwareIntegration.message',
  [PRICE_MONITORING_SERVICE_CONTACT_TOPIC]: 'contact.form.priceMonitoring.message',
  [AI_AUTOMATION_SERVICE_CONTACT_TOPIC]: 'contact.form.aiAutomation.message',
  [AI_AGENT_SERVICE_CONTACT_TOPIC]: 'contact.form.aiAgent.message',
  [BUSINESS_DASHBOARD_SERVICE_CONTACT_TOPIC]: 'contact.form.businessDashboard.message',
  [MOBILE_APP_SERVICE_CONTACT_TOPIC]: 'contact.form.mobileApp.message',
  [MAINTENANCE_SERVICE_CONTACT_TOPIC]: 'contact.form.siteMaintenance.message',
  [WEBSITE_REPAIR_SERVICE_CONTACT_TOPIC]: 'contact.form.websiteRepair.message',
  [EMAIL_DELIVERABILITY_SERVICE_CONTACT_TOPIC]: 'contact.form.emailSpamFix.message',
  [PRICING_PAGE_CONTACT_TOPIC]: 'contact.form.pricing.message',
}
