import { z } from "zod";
import { CountryAlpha2Enum } from "./country";

// Enums object

export const Enums = {
  Country: CountryAlpha2Enum,
  AgeCategory: z.enum(["ADULT", "MINOR"]),
  AuthenticationType: z.enum(["EMAIL", "GOOGLE"]),
  Currency: z.enum(["PEN", "USD"]),
  CodeType: z.enum(["RECURRENCE"]),
  CodeTargetUser: z.enum(["ALL", "NEW_USER", "RESUBSCRIPTION"]),
  ComplaintType: z.enum(["CLAIM", "COMPLAINT"]),
  SupportStatus: z.enum(["OPENED", "CLOSED", "ARCHIVED"]),
  DocumentType: z.enum(["CE", "DNI", "PS", "OT"]),
  EventStatus: z.enum(["ACTIVE", "INACTIVE"]),
  EventType: z.enum(["PRIZE", "PRODUCT", "GAME", "IN-PERSON", "SPECIAL"]),
  EventInviteStatus: z.enum(["PENDING", "ACCEPTED"]),
  EventTargetUser: z.enum(["SUBSCRIBED", "FIDELITY"]),
  Gender: z.enum(["F", "M", "NB", "NO"]),
  InfluencerStatus: z.enum(["ACTIVE", "INACTIVE"]),
  TransactionState: z.enum([
    "PROCESSING",
    "FAIL",
    "SUCCESS",
    "REFUND",
    "PENDING",
  ]),
  TransactionType: z.enum([
    "PURCHASE",
    "RECURRENCE",
    "RECURRENCE_RENEWAL",
    "RECURRENCE_EXTENSION",
    "RECURRENCE_CODE_REDEMPTION",
  ]),
  TransactionChannel: z.enum(["CARD", "YAPE", "PAGO_LINK", "CODE"]),
  InvoiceDestination: z.enum(["PERSON", "COMPANY"]),
  PaymentProvider: z.enum(["CULQI", "PAYPAL", "PAYU"]),
  PaymentMethod: z.enum([
    "AMEX",
    "DINERS",
    "MASTERCARD",
    "MASTERCARD_DEBIT",
    "PAGOEFECTIVO",
    "VISA",
    "VISA_DEBIT",
    "YAPE",
  ]),
  PaymentProviderEventState: z.enum(["FAIL", "SUCCESS"]),
  PaymentProviderEventType: z.enum([
    "USER_CREATION",
    "USER_UPDATE",
    "CARD_CREATION",
    "CHARGE_CREATION",
  ]),
  RecurrenceVariant: z.enum([
    "RECURRENCE_CREATION",
    "RECURRENCE_RENEWAL",
    "RECURRENCE_EXTENSION",
  ]),
  RecurrenceType: z.enum(["CARD", "MANUAL", "CODE"]),
  RecurrenceStatus: z.enum(["CREATING", "ACTIVE", "INACTIVE", "PAUSED"]),
  SortingDirection: z.enum(["ASCENDANT", "DESCENDANT"]),
  AttributeType: z.enum(["TEXT", "MULTI", "SINGLE", "FILE"]),
  AttributeEntity: z.enum(["USER", "INFLUENCER"]),
  BusinessPromotionType: z.enum(["PERSONAL", "GLOBAL"]),
  BusinessPromotionStatus: z.enum(["ACTIVE", "INACTIVE"]),
  BusinessPromotionGroup: z.enum(["HIGHLIGHTED"]),
  BusinessPromotionCategory: z.enum(["RESTAURANT", "HEALTH", "ELECTRONICS"]),
  StorageFolderName: z.enum([
    "business",
    "business-promotions",
    "events",
    "influencer",
    "support",
  ]),
  EmailTemplateType: z.enum([
    "notification",
    "invoice",
    "passwordReset",
    "welcome",
    "complaint",
    "newAdmin",
    "contact",
    "support",
    "onboard",
    "eventInvite",
    "eventWinner",
    "userVerification",
    "reminder1Day",
    "reminder7Days",
    "subscriptionFailed",
    "subscriptionExpired",
    "pickInPersonEventWinners",
    "marketingNewsletter",
  ]),
  Provider: z.enum(["CULQI", "PAYU", "GOOGLE", "ZENDESK", "TWILIO"]),
  MessageStatus: z.enum([
    "queued",
    "sending",
    "sent",
    "failed",
    "delivered",
    "undelivered",
    "receiving",
    "received",
    "accepted", // Messaging Service only
    "scheduled", // Messaging Service only
    "read", // RCS / WhatsApp with read receipts
    "partially_delivered", // Deprecated
    "canceled", // Messaging Service only
  ]),
  CampaingType: z.enum(["EMAIL", "SMS", "WSP"]),
  CampaignTarget: z.enum(["ALL", "CUSTOM"]),
};

// Common
export type AuthenticationType = z.infer<typeof Enums.AuthenticationType>;
export type Currency = z.infer<typeof Enums.Currency>;
export type DocumentType = z.infer<typeof Enums.DocumentType>;
export type Gender = z.infer<typeof Enums.Gender>;
export type SortingDirection = z.infer<typeof Enums.SortingDirection>;
export type EmailTemplateType = z.infer<typeof Enums.EmailTemplateType>;
export type Provider = z.infer<typeof Enums.Provider>;

// Event
export type EventStatus = z.infer<typeof Enums.EventStatus>;
export type EventType = z.infer<typeof Enums.EventType>;
export type EventTargetUser = z.infer<typeof Enums.EventTargetUser>;

// Influencer
export type InfluencerStatus = z.infer<typeof Enums.InfluencerStatus>;

// Invoice
export type InvoiceDestination = z.infer<typeof Enums.InvoiceDestination>;

// Transaction
export type TransactionState = z.infer<typeof Enums.TransactionState>;
export type TransactionType = z.infer<typeof Enums.TransactionType>;
export type TransactionChanel = z.infer<typeof Enums.TransactionChannel>;

// Payment
export type PaymentProvider = z.infer<typeof Enums.PaymentProvider>;
export type PaymentMethod = z.infer<typeof Enums.PaymentMethod>;
export type PaymentProviderEventState = z.infer<
  typeof Enums.PaymentProviderEventState
>;
export type PaymentProviderEventType = z.infer<
  typeof Enums.PaymentProviderEventType
>;

// Recurrent Payment
export type RecurrenceVariant = z.infer<typeof Enums.RecurrenceVariant>;
export type RecurrenceType = z.infer<typeof Enums.RecurrenceType>;
export type RecurrenceStatus = z.infer<typeof Enums.RecurrenceStatus>;

// Complaints
export type ComplaintType = z.infer<typeof Enums.ComplaintType>;
export type SupportStatus = z.infer<typeof Enums.SupportStatus>;
export type AgeCategory = z.infer<typeof Enums.AgeCategory>;

// Attribute
export type AttributeType = z.infer<typeof Enums.AttributeType>;
export type AttributeEntity = z.infer<typeof Enums.AttributeEntity>;

// Business promotion
export type BusinessPromotionType = z.infer<typeof Enums.BusinessPromotionType>;
export type BusinessPromotionStatus = z.infer<
  typeof Enums.BusinessPromotionStatus
>;
export type BusinessPromotionGroup = z.infer<
  typeof Enums.BusinessPromotionGroup
>;
export type BusinessPromotionCategory = z.infer<
  typeof Enums.BusinessPromotionCategory
>;

// Storage
export type StorageFolderName = z.infer<typeof Enums.StorageFolderName>;

// Code
export type CodeTargetUser = z.infer<typeof Enums.CodeTargetUser>;
export type CodeType = z.infer<typeof Enums.CodeType>;

// Marketing / messaging
export type MessageStatus = z.infer<typeof Enums.MessageStatus>;
export type CampaingType = z.infer<typeof Enums.CampaingType>;
export type CampaignTarget = z.infer<typeof Enums.CampaignTarget>;
