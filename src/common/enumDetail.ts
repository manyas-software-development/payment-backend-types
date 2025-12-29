import { BusinessPromotionCategory, BusinessPromotionGroup } from "./enums";

type EnumDetail<T> = {
  id: T;
  label: string;
};

export const BusinessPromotionGroupDetail: EnumDetail<BusinessPromotionGroup>[] =
  [
    {
      id: "HIGHLIGHTED",
      label: "Destacados",
    },
  ];

export const BusinessPromotionCategoryDetail: EnumDetail<BusinessPromotionCategory>[] =
  [
    {
      id: "HEALTH",
      label: "Salud",
    },
    {
      id: "ELECTRONICS",
      label: "Electronicos",
    },
    {
      id: "RESTAURANT",
      label: "Restaurantes",
    },
  ];
