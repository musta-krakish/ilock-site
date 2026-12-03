type InstallmentSource = {
	price: number;
	installment: { monthly?: number | null; months?: number | null };
};

/** Kaspi term in months (12 unless the editor set another). */
export const kaspiMonths = (lock: InstallmentSource) => lock.installment.months || 12;

/**
 * Monthly Kaspi payment for `price`. The editor's fixed payment belongs to the base price;
 * other prices (dearer colours) fall back to price ÷ term, rounded to 100 ₸.
 */
export function kaspiMonthly(lock: InstallmentSource, price = lock.price) {
	return price === lock.price && lock.installment.monthly
		? lock.installment.monthly
		: Math.round(price / kaspiMonths(lock) / 100) * 100;
}
