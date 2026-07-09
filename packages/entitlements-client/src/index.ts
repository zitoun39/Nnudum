import { ApiClient } from '@nudum/api-client';

export interface ModuleEntitlement {
  organization_id: string;
  module_key: 'mahattati' | 'jawdati' | 'archivi' | 'mawaridi';
  status: 'active' | 'disabled' | 'suspended';
  plan_tier: string;
  activated_at?: Date;
  expires_at?: Date;
  listing_quota?: number; // For Mawaridi
}

export class EntitlementGuard {
  constructor(private apiClient: ApiClient) {}

  /**
   * Check if the current organization has access to a specific module
   */
  async checkAccess(moduleKey: string): Promise<boolean> {
    try {
      const entitlement: ModuleEntitlement = await this.apiClient.get(
        `/entitlements/${moduleKey}`
      );
      return entitlement.status === 'active';
    } catch (error) {
      console.error('Failed to check entitlement:', error);
      return false;
    }
  }

  /**
   * Get full entitlement details for a module
   */
  async getEntitlement(moduleKey: string): Promise<ModuleEntitlement | null> {
    try {
      return await this.apiClient.get(`/entitlements/${moduleKey}`);
    } catch (error) {
      console.error('Failed to get entitlement:', error);
      return null;
    }
  }

  /**
   * Check if user can perform an action that requires a specific entitlement
   * Usage: await guard.requireAccess('mahattati', 'create_plant')
   */
  async requireAccess(
    moduleKey: string,
    action?: string
  ): Promise<{ allowed: boolean; reason?: string }> {
    const entitlement = await this.getEntitlement(moduleKey);
    
    if (!entitlement) {
      return { allowed: false, reason: 'Entitlement not found' };
    }

    if (entitlement.status !== 'active') {
      return { allowed: false, reason: `Module is ${entitlement.status}` };
    }

    if (entitlement.expires_at && new Date(entitlement.expires_at) < new Date()) {
      return { allowed: false, reason: 'Subscription expired' };
    }

    // Mawaridi-specific quota check
    if (moduleKey === 'mawaridi' && entitlement.listing_quota) {
      const currentListings = await this.apiClient.get('/mawaridi/listings/count');
      if (currentListings >= entitlement.listing_quota) {
        return { allowed: false, reason: 'Listing quota exceeded' };
      }
    }

    return { allowed: true };
  }
}
