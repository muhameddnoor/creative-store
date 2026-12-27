import { Order, OrderStage } from '../types/oms';

export const ORDER_STAGES: OrderStage[] = [
  '01_NEW_ORDER',
  '02_NEEDS_ADDRESS_CONFIRMATION',
  '03_PENDING_CONFIRMATION',
  '04_CONFIRMED',
  '05_WAITING_PRODUCTION',
  '06_IN_PRODUCTION',
  '07_PRODUCTION_DONE',
  '08_READY_TO_PACK',
  '09_READY_TO_SHIP',
  '10_SENT_TO_ENJAD',
  '11_SHIPPED',
  '12_DELIVERED',
];

export const STAGE_LABELS: Record<OrderStage, { en: string; ar: string; color: string }> = {
  '01_NEW_ORDER': { en: 'New Order', ar: 'طلب جديد', color: 'bg-zinc-500/20 text-zinc-200 border-zinc-400/25' },
  '02_NEEDS_ADDRESS_CONFIRMATION': { en: 'Needs Address', ar: 'مراجعة العنوان', color: 'bg-amber-500/15 text-amber-300 border-amber-400/25' },
  '03_PENDING_CONFIRMATION': { en: 'Pending Confirm', ar: 'بانتظار التأكيد', color: 'bg-yellow-500/15 text-yellow-200 border-yellow-400/25' },
  '04_CONFIRMED': { en: 'Confirmed', ar: 'مؤكّد', color: 'bg-violet-500/20 text-violet-200 border-violet-400/30' },
  '05_WAITING_PRODUCTION': { en: 'Waiting Production', ar: 'انتظار الإنتاج', color: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/25' },
  '06_IN_PRODUCTION': { en: 'In Production', ar: 'قيد الإنتاج', color: 'bg-purple-500/20 text-purple-200 border-purple-400/30' },
  '07_PRODUCTION_DONE': { en: 'Production Done', ar: 'انتهى الإنتاج', color: 'bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/30' },
  '08_READY_TO_PACK': { en: 'Ready To Pack', ar: 'جاهز للتغليف', color: 'bg-cyan-500/15 text-cyan-200 border-cyan-400/25' },
  '09_READY_TO_SHIP': { en: 'Ready To Ship', ar: 'جاهز للشحن', color: 'bg-sky-500/15 text-sky-200 border-sky-400/25' },
  '10_SENT_TO_ENJAD': { en: 'Sent To Enjad', ar: 'تم الإرسال لـ Enjad', color: 'bg-blue-500/15 text-blue-200 border-blue-400/25' },
  '11_SHIPPED': { en: 'Shipped', ar: 'تم الشحن', color: 'bg-teal-500/15 text-teal-200 border-teal-400/25' },
  '12_DELIVERED': { en: 'Delivered', ar: 'تم التسليم', color: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25' },
};

export function isAddressComplete(order: Order): boolean {
  const a = order.shippingAddress;
  return Boolean(
    a.governorate?.trim() &&
    a.area?.trim() &&
    a.street?.trim() &&
    a.building?.trim() &&
    a.apartment?.trim()
  );
}

export interface TransitionResult {
  allowed: boolean;
  reasonEn?: string;
  reasonAr?: string;
}

/**
 * Strict transition validator:
 * - Blocks confirmation if address or required contact details are missing.
 * - Blocks production stages until order is confirmed & addressVerified === true.
 * - Blocks shipping stages until every order item has productionStatus === 'DONE'.
 */
export function validateStageTransition(order: Order, next: OrderStage): TransitionResult {
  const currentIdx = ORDER_STAGES.indexOf(order.stage);
  const nextIdx = ORDER_STAGES.indexOf(next);

  if (nextIdx === -1) {
    return { allowed: false, reasonEn: 'Invalid target stage.', reasonAr: 'مرحلة غير صالحة.' };
  }

  // Prevent skipping more than 1 step forward except to NEEDS_ADDRESS_CONFIRMATION
  if (nextIdx > currentIdx + 1 && next !== '02_NEEDS_ADDRESS_CONFIRMATION') {
    const canAutoJumpToConfirm = currentIdx === 0 && next === '03_PENDING_CONFIRMATION';
    if (!canAutoJumpToConfirm) {
      return {
        allowed: false,
        reasonEn: 'Cannot skip workflow stages — advance sequentially.',
        reasonAr: 'لا يمكن تخطّي المراحل — يجب التدرّج وفق المسار الصارم.',
      };
    }
  }

  if (next === '04_CONFIRMED') {
    if (!order.customerName?.trim() || !order.phone?.trim()) {
      return {
        allowed: false,
        reasonEn: 'Customer name and phone are required before confirming.',
        reasonAr: 'لا يمكن التأكيد بدون اسم ورقم هاتف العميل.',
      };
    }
    if (!isAddressComplete(order) || !order.addressVerified) {
      return {
        allowed: false,
        reasonEn: 'Address must be complete and verified in Address Verification first.',
        reasonAr: 'يجب استكمال العنوان وتأكيده أولاً من وحدة مراجعة العناوين.',
      };
    }
  }

  if (['05_WAITING_PRODUCTION', '06_IN_PRODUCTION', '07_PRODUCTION_DONE'].includes(next)) {
    if (!order.addressVerified || currentIdx < 3) {
      return {
        allowed: false,
        reasonEn: 'Cannot start production before order confirmation and address verification.',
        reasonAr: 'ممنوع بدء الإنتاج قبل تأكيد الطلب وتوثيق العنوان.',
      };
    }
  }

  if (['08_READY_TO_PACK', '09_READY_TO_SHIP', '10_SENT_TO_ENJAD'].includes(next)) {
    const allDone = order.items.length > 0 && order.items.every((i) => i.productionStatus === 'DONE');
    if (!allDone) {
      return {
        allowed: false,
        reasonEn: 'All order pieces must be marked DONE in Production Manager before packing/shipping.',
        reasonAr: 'يجب تعليم جميع القطع بـ DONE في الإنتاج قبل التغليف أو الشحن.',
      };
    }
  }

  return { allowed: true };
}

export function getNextStage(stage: OrderStage): OrderStage | null {
  const idx = ORDER_STAGES.indexOf(stage);
  if (idx < 0 || idx >= ORDER_STAGES.length - 1) return null;
  return ORDER_STAGES[idx + 1];
}
