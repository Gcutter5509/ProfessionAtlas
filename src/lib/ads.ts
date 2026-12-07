/**
 * Рекламные места на сайте.
 * placeholders: true — показываем пустые плашки «Реклама», если для слота не задан data-ad-slot;
 * false — незаполненные рекламные места скрыты.
 * В slots укажите числовые data-ad-slot из AdSense (Объявления → По рекламным блокам).
 */
export type AdSlotId =
  | "rail-left"
  | "rail-right"
  | "bottom"
  | "catalog-middle"
  | "profession-middle";

export const ADS: {
  placeholders: boolean;
  clientId: string;
  slots: Partial<Record<AdSlotId, string>>;
} = {
  placeholders: false,
  clientId: "ca-pub-8010827741406624",
  slots: {
    "rail-left": "1818125807",
    "rail-right": "1818125807",
    bottom: "3835970398",
    "catalog-middle": "3835970398",
    "profession-middle": "3835970398",
  },
};

