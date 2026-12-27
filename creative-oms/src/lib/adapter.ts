import { collection, doc, getDocs, setDoc, addDoc, updateDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import {
  AuditLog,
  CatalogProduct,
  Customer,
  DeliveryRecoveryTask,
  NotificationItem,
  Order,
  ProductionBatch,
  Shipment,
  StaffUser,
  StorefrontConfig,
} from '../types/oms';
import {
  MOCK_AUDIT_LOGS,
  MOCK_BATCHES,
  MOCK_CUSTOMERS,
  MOCK_NOTIFICATIONS,
  MOCK_ORDERS,
  MOCK_RECOVERY,
  MOCK_SHIPMENTS,
} from '../data/mockSeed';
import { DEFAULT_CATALOG, DEFAULT_STORE_CONFIG } from '../data/catalogSeed';

const STORAGE_KEYS = {
  orders: 'cr_oms_orders_v1',
  customers: 'cr_oms_customers_v1',
  batches: 'cr_oms_batches_v1',
  shipments: 'cr_oms_shipments_v1',
  recovery: 'cr_oms_recovery_v1',
  notifications: 'cr_oms_notifications_v1',
  audit: 'cr_oms_audit_v1',
  storefrontOrders: 'cr_orders',
  storefrontCatalog: 'cr_catalog_v1',
  storefrontConfig: 'cr_store_config_v1',
};

export interface OmsSnapshot {
  orders: Order[];
  customers: Customer[];
  batches: ProductionBatch[];
  shipments: Shipment[];
  recovery: DeliveryRecoveryTask[];
  notifications: NotificationItem[];
  auditLogs: AuditLog[];
  products: CatalogProduct[];
  storeConfig: StorefrontConfig;
  mode: 'FIRESTORE' | 'LOCAL_DEMO';
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    /* ignore quota errors */
  }
}

/**
 * Seamlessly imports orders placed on the storefront (`localStorage['cr_orders']`)
 * into the OMS 12-stage schema without duplicating existing order numbers.
 */
function mergeStorefrontOrders(existing: Order[]): Order[] {
  const sfOrders = readJson<Array<Record<string, unknown>>>(STORAGE_KEYS.storefrontOrders, []);
  if (!sfOrders.length) return existing;
  const known = new Set(existing.map((o) => o.orderNumber));
  const imported: Order[] = [];

  for (const raw of sfOrders) {
    const num = String(raw.code || '').trim();
    if (!num || known.has(num)) continue;
    known.add(num);
    const addrText = String(raw.address || '');
    const addrParts = addrText.split(',').map((s) => s.trim());
    const payMethodRaw = String(raw.payMethod || 'cod').toUpperCase();
    const method = payMethodRaw.includes('INSTA')
      ? 'INSTAPAY'
      : payMethodRaw.includes('VF') || payMethodRaw.includes('VODA')
        ? 'VODAFONE_CASH'
        : 'COD';
    const total = Number(raw.total || 950);
    const dep = Number(raw.depositAmt || 0);
    const rem = Number(raw.remainingAmt ?? Math.max(0, total - dep));
    const isFull = raw.payPlan === 'full100';
    const itemsStr = String(raw.items || 'CREATIVE Crewneck (M) x1');

    imported.push({
      id: `sf-${num}`,
      orderNumber: num,
      customerId: `cust-sf-${String(raw.phone || num).replace(/\W/g, '')}`,
      customerName: String(raw.name || 'Storefront Customer'),
      phone: String(raw.phone || ''),
      shippingAddress: {
        governorate: 'Cairo',
        area: addrParts[0] || '',
        street: addrParts[1] || addrText,
        building: (addrText.match(/Bldg\s*([^,]+)/i)?.[1] || '').trim(),
        floor: (addrText.match(/Floor\s*([^,]+)/i)?.[1] || '').trim(),
        apartment: (addrText.match(/Apt\s*([^,(]+)/i)?.[1] || '').trim(),
        mapUrl: raw.mapUrl ? String(raw.mapUrl) : undefined,
      },
      addressVerified: Boolean(raw.mapUrl),
      fitProfile: raw.height && raw.weight ? { heightCm: Number(raw.height), weightKg: Number(raw.weight) } : undefined,
      stage: raw.mapUrl ? '03_PENDING_CONFIRMATION' : '02_NEEDS_ADDRESS_CONFIRMATION',
      extraStatuses: [isFull ? 'DEPOSIT_PAID' : 'DEPOSIT_PENDING'],
      paymentMethod: method,
      depositStatus: isFull ? 'FULL_PAID' : dep > 0 ? 'DEPOSIT_PENDING' : 'NONE',
      depositAmount: dep,
      codAmount: rem,
      subtotal: total,
      discount: 0,
      shippingFee: 0,
      total,
      source: 'STOREFRONT',
      items: itemsStr.split(',').map((seg, i) => ({
        id: `sf-it-${num}-${i}`,
        sku: seg.includes('CUSTOM') ? 'CUST' : `CR-0${(i % 9) + 1}`,
        name: seg.trim(),
        color: 'Washed Black',
        size: seg.match(/\((S|M|L|XL|XXL)\)/)?.[1] || 'M',
        qty: Number(seg.match(/x(\d+)/i)?.[1] || 1),
        unitPrice: 950,
        isCustom: seg.includes('CUSTOM'),
        productionStatus: 'PENDING',
      })),
      timeline: [
        { at: new Date().toISOString(), actor: 'Storefront Sync', label: 'Synced from live checkout', labelAr: 'تم استيراد الطلب من صفحة الدفع', stage: '01_NEW_ORDER' },
      ],
      isDemo: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }

  return [...imported, ...existing];
}

export const DataAdapter = {
  async loadAll(): Promise<OmsSnapshot> {
    if (isFirebaseConfigured && db) {
      try {
        const [oSnap, cSnap, bSnap, sSnap, rSnap, nSnap, aSnap] = await Promise.all([
          getDocs(collection(db, 'orders')),
          getDocs(collection(db, 'customers')),
          getDocs(collection(db, 'production_batches')),
          getDocs(collection(db, 'shipments')),
          getDocs(collection(db, 'delivery_recovery_tasks')),
          getDocs(collection(db, 'notifications')),
          getDocs(collection(db, 'audit_logs')),
        ]);
      return {
          orders: oSnap.docs.map((d) => d.data() as Order),
          customers: cSnap.docs.map((d) => d.data() as Customer),
          batches: bSnap.docs.map((d) => d.data() as ProductionBatch),
          shipments: sSnap.docs.map((d) => d.data() as Shipment),
          recovery: rSnap.docs.map((d) => d.data() as DeliveryRecoveryTask),
          notifications: nSnap.docs.map((d) => d.data() as NotificationItem),
          auditLogs: aSnap.docs.map((d) => d.data() as AuditLog),
          products: readJson<CatalogProduct[]>(STORAGE_KEYS.storefrontCatalog, DEFAULT_CATALOG),
          storeConfig: { ...DEFAULT_STORE_CONFIG, ...readJson<Partial<StorefrontConfig>>(STORAGE_KEYS.storefrontConfig, {}) },
          mode: 'FIRESTORE',
        };
      } catch (err) {
        console.warn('Firestore unavailable, falling back to LocalSyncAdapter:', err);
      }
    }

    const baseOrders = readJson<Order[]>(STORAGE_KEYS.orders, MOCK_ORDERS);
    const mergedOrders = mergeStorefrontOrders(baseOrders);
    writeJson(STORAGE_KEYS.orders, mergedOrders);

    return {
      orders: mergedOrders,
      customers: readJson<Customer[]>(STORAGE_KEYS.customers, MOCK_CUSTOMERS),
      batches: readJson<ProductionBatch[]>(STORAGE_KEYS.batches, MOCK_BATCHES),
      shipments: readJson<Shipment[]>(STORAGE_KEYS.shipments, MOCK_SHIPMENTS),
      recovery: readJson<DeliveryRecoveryTask[]>(STORAGE_KEYS.recovery, MOCK_RECOVERY),
      notifications: readJson<NotificationItem[]>(STORAGE_KEYS.notifications, MOCK_NOTIFICATIONS),
      auditLogs: readJson<AuditLog[]>(STORAGE_KEYS.audit, MOCK_AUDIT_LOGS),
      products: readJson<CatalogProduct[]>(STORAGE_KEYS.storefrontCatalog, DEFAULT_CATALOG),
      storeConfig: { ...DEFAULT_STORE_CONFIG, ...readJson<Partial<StorefrontConfig>>(STORAGE_KEYS.storefrontConfig, {}) },
      mode: 'LOCAL_DEMO',
    };
  },

  async saveOrder(order: Order): Promise<void> {
    if (isFirebaseConfigured && db) {
      await setDoc(doc(db, 'orders', order.id), order, { merge: true });
      return;
    }
    const list = readJson<Order[]>(STORAGE_KEYS.orders, MOCK_ORDERS);
    const idx = list.findIndex((o) => o.id === order.id);
    if (idx >= 0) list[idx] = order;
    else list.unshift(order);
    writeJson(STORAGE_KEYS.orders, list);
  },

  async saveCollectionLocal<T>(key: keyof typeof STORAGE_KEYS, items: T[]): Promise<void> {
    writeJson(STORAGE_KEYS[key], items);
  },

  async saveCatalog(products: CatalogProduct[]): Promise<boolean> {
    try {
      localStorage.setItem(STORAGE_KEYS.storefrontCatalog, JSON.stringify(products));
      if (isFirebaseConfigured && db) {
        await Promise.all(products.map((p) => setDoc(doc(db!, 'products', p.id), p, { merge: true })));
      }
      return true;
    } catch (err) {
      console.error('Failed to save catalog (likely storage quota):', err);
      return false;
    }
  },

  async saveStoreConfig(cfg: StorefrontConfig): Promise<boolean> {
    try {
      localStorage.setItem(STORAGE_KEYS.storefrontConfig, JSON.stringify(cfg));
      if (isFirebaseConfigured && db) {
        await setDoc(doc(db, 'store_config', 'default'), cfg, { merge: true });
      }
      return true;
    } catch (err) {
      console.error('Failed to save store config:', err);
      return false;
    }
  },

  async appendAuditLog(entry: Omit<AuditLog, 'id' | 'createdAt'>, actor: StaffUser): Promise<AuditLog> {
    const log: AuditLog = {
      ...entry,
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      actorId: actor.uid,
      actorName: actor.displayName,
      actorRole: actor.role,
      createdAt: new Date().toISOString(),
    };
    if (isFirebaseConfigured && db) {
      await addDoc(collection(db, 'audit_logs'), log);
    } else {
      const list = readJson<AuditLog[]>(STORAGE_KEYS.audit, MOCK_AUDIT_LOGS);
      list.unshift(log);
      writeJson(STORAGE_KEYS.audit, list);
    }
    return log;
  },

  async markNotificationRead(id: string): Promise<void> {
    if (isFirebaseConfigured && db) {
      await updateDoc(doc(db, 'notifications', id), { read: true });
      return;
    }
    const list = readJson<NotificationItem[]>(STORAGE_KEYS.notifications, MOCK_NOTIFICATIONS);
    writeJson(STORAGE_KEYS.notifications, list.map((n) => (n.id === id ? { ...n, read: true } : n)));
  },
};
