
import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import FreeQuote from '@/models/FreeQuote'
import mongoose from 'mongoose'



export const runtime = 'nodejs'

const COMMON_EMAIL_PROVIDERS = [
  'gmail.com',
  'googlemail.com',
  'outlook.com',
  'hotmail.com',
  'live.com',
  'msn.com',
  'yahoo.com',
  'yahoo.co.in',
  'icloud.com',
  'me.com',
  'mac.com',
  'proton.me',
  'protonmail.com',
  'zoho.com',
  'rediffmail.com',
]

function validateEmail(value) {
  const email = value.trim().toLowerCase()

  if (!email || email.length > 254) {
    return 'Please enter a valid email address.'
  }

  const emailPattern =
    /^[a-z0-9](?:[a-z0-9.!#$%&'*+/=?^_`{|}~-]*[a-z0-9])?@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i

  if (!emailPattern.test(email)) {
    return 'Please enter a valid email address.'
  }

  const [localPart, domain] = email.split('@')

  if (
    localPart.length > 64 ||
    localPart.includes('..') ||
    domain.split('.').some((part) => part.length > 63)
  ) {
    return 'Please enter a valid email address.'
  }

  if (!COMMON_EMAIL_PROVIDERS.includes(domain)) {
    return 'Please use a supported email provider, such as Gmail or Outlook.'
  }

  return ''
}

export async function POST(request) {
  try {
    let body

    try {
      body = await request.json()
    } catch {
      return NextResponse.json(
        { message: 'Invalid request body.' },
        { status: 400 }
      )
    }

    const name = String(body.name || '').trim()
    const phone = String(body.phone || '').trim()
    const email = String(body.email || '').trim().toLowerCase()
    const destination = String(body.destination || '').trim()
    const message = String(body.message || '').trim()
    const rawTravelDate = body.travelDate || ''
    const travelers = Number(body.travelers ?? 2)

    if (!name || name.length > 100) {
      return NextResponse.json(
        { message: 'Please provide a valid name.' },
        { status: 400 }
      )
    }

    if (!/^[+()\d\s.-]{7,20}$/.test(phone)) {
      return NextResponse.json(
        { message: 'Please provide a valid phone number.' },
        { status: 400 }
      )
    }

      const emailError = validateEmail(email)

      if (emailError) {
        return NextResponse.json(
          { message: emailError },
          { status: 400 }
        )
      }

    if (!destination || destination.length > 150) {
      return NextResponse.json(
        { message: 'Please select or enter a valid destination.' },
        { status: 400 }
      )
    }

    if (
      !Number.isInteger(travelers) ||
      travelers < 1 ||
      travelers > 20
    ) {
      return NextResponse.json(
        { message: 'Travelers must be between 1 and 20.' },
        { status: 400 }
      )
    }

    if (message.length > 1500) {
      return NextResponse.json(
        { message: 'Your message is too long.' },
        { status: 400 }
      )
    }

    let travelDate = null

    if (rawTravelDate) {
      if (
        typeof rawTravelDate !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(rawTravelDate)
      ) {
        return NextResponse.json(
          { message: 'Please provide a valid travel date.' },
          { status: 400 }
        )
      }

      const parsedDate = new Date(`${rawTravelDate}T00:00:00.000Z`)

      if (
        Number.isNaN(parsedDate.getTime()) ||
        parsedDate.toISOString().slice(0, 10) !== rawTravelDate ||
        parsedDate.getTime() < Date.now() - 24 * 60 * 60 * 1000
      ) {
        return NextResponse.json(
          { message: 'Please choose a valid future travel date.' },
          { status: 400 }
        )
      }

      travelDate = parsedDate
    }

    await connectDB()

    const lead = await FreeQuote.create({
      name,
      phone,
      email,
      destination,
      travelers,
      travelDate,
      message
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Your free quote request has been received.',
        leadId: lead._id.toString()
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Free quote submission failed:', error)

    return NextResponse.json(
      { message: 'Unable to submit your request right now. Please try again.' },
      { status: 500 }
    )
  }
}


// Keep your existing imports and POST function.
// Add this DELETE handler to the same route.js file.

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: 'Invalid enquiry ID.' },
        { status: 400 }
      )
    }

    await connectDB()

    const deletedQuote = await FreeQuote.findByIdAndDelete(id)

    if (!deletedQuote) {
      return NextResponse.json(
        { success: false, message: 'Enquiry not found.' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Free quote enquiry deleted successfully.'
    })
  } catch (error) {
    console.error('Delete free quote failed:', error)

    return NextResponse.json(
      { success: false, message: 'Unable to delete this enquiry.' },
      { status: 500 }
    )
  }
}
