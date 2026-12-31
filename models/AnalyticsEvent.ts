import mongoose, { Schema, type InferSchemaType, type Model } from 'mongoose'
import { ANALYTICS_EVENTS, TRAFFIC_SOURCES } from '@/lib/analytics-schema'

const AnalyticsEventSchema = new Schema(
  {
    event: {
      type: String,
      enum: ANALYTICS_EVENTS,
      required: true,
      index: true,
    },
    path: {
      type: String,
      required: true,
      maxlength: 200,
      index: true,
    },
    /** Ephemeral random per-tab session token (no IP, no fingerprint, no PII). */
    sessionId: {
      type: String,
      required: true,
      maxlength: 64,
      index: true,
    },
    /** Normalized traffic source bucket only (never raw query strings). */
    source: {
      type: String,
      enum: TRAFFIC_SOURCES,
      default: 'Direct',
      index: true,
    },
    /** Optional safe target identifier (e.g., project slug or blog slug). */
    label: {
      type: String,
      maxlength: 120,
      default: '',
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    versionKey: false,
    collection: 'analytics_events',
  }
)

AnalyticsEventSchema.index({ createdAt: -1, event: 1 })
AnalyticsEventSchema.index({ createdAt: -1, path: 1 })
AnalyticsEventSchema.index({ createdAt: -1, source: 1 })

export type AnalyticsEventDoc = InferSchemaType<typeof AnalyticsEventSchema>

export const AnalyticsEvent: Model<AnalyticsEventDoc> =
  (mongoose.models.AnalyticsEvent as Model<AnalyticsEventDoc> | undefined) ??
  mongoose.model<AnalyticsEventDoc>('AnalyticsEvent', AnalyticsEventSchema)
