import mongoose, { Schema, Document, models } from "mongoose";

export interface ISettings extends Document {
  cashierPin: string;
  kitchenPin: string;
  lastPinResetDate: Date;
  learnedPairings?: Record<string, string[]>;
  learnedPairingsLastUpdated?: Date | null;
}

const SettingsSchema = new Schema<ISettings>(
  {
    cashierPin: { type: String, required: true },
    kitchenPin: { type: String, required: true },
    lastPinResetDate: { type: Date, required: true, default: Date.now },
    learnedPairings: { type: Schema.Types.Mixed, default: {} },
    learnedPairingsLastUpdated: { type: Date, default: null },
  },
  { timestamps: true }
);

export const Settings = models.Settings || mongoose.model<ISettings>("Settings", SettingsSchema);
