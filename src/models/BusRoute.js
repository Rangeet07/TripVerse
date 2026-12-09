
import mongoose from 'mongoose'

const BusRouteSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true
    },

    destination: {
      type: String,
      required: true,
      trim: true
    },

    state: {
      type: String,
      default: ''
    },

    description: {
      type: String,
      default: ''
    },

    routes: [
      {
        name: { type: String, required: true },
        boardingPoint: { type: String, default: '' },
        dropPoint: { type: String, default: '' },
        busType: { type: String, default: '' },
        operator: { type: String, default: '' },
        departureTime: { type: String, default: '' },
        fare: { type: String, default: '' },
        notes: { type: String, default: '' }
      }
    ],

    images: [
      {
        url: { type: String, required: true },
        alt: { type: String, default: '' },
        caption: { type: String, default: '' }
      }
    ]
  },
  { timestamps: true }
)

export default mongoose.models.BusRoute ||
  mongoose.model('BusRoute', BusRouteSchema)
