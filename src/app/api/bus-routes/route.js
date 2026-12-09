
import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import BusRoute from '@/models/BusRoute';

export const dynamic = 'force-dynamic';

// GET /api/bus-routes
// GET /api/bus-routes?slug=kolkata
export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');

    if (slug) {
      const busRoute = await BusRoute.findOne({
        slug: slug.trim().toLowerCase(),
      }).lean();

      if (!busRoute) {
        return NextResponse.json(
          {
            success: false,
            message: 'Bus route not found',
          },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        busRoute,
      });
    }

    const busRoutes = await BusRoute.find({})
      .sort({ destination: 1 })
      .lean();

    return NextResponse.json({
      success: true,
      count: busRoutes.length,
      busRoutes,
    });
  } catch (error) {
    console.error('GET /api/bus-routes error:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch bus routes',
      },
      { status: 500 }
    );
  }
}

// POST /api/bus-routes

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const {
      slug,
      destination,
      state = '',
      description = '',
      routes = [],
      images = [],
    } = body;

    if (
      typeof destination !== 'string' ||
      !destination.trim()
    ) {
      return NextResponse.json(
        { success: false, message: 'Destination is required' },
        { status: 400 }
      );
    }

    if (!Array.isArray(routes) || !Array.isArray(images)) {
      return NextResponse.json(
        { success: false, message: 'Routes and images must be arrays' },
        { status: 400 }
      );
    }

    const normalizedSlug = (
      typeof slug === 'string' && slug.trim()
        ? slug
        : destination
    )
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    if (!normalizedSlug) {
      return NextResponse.json(
        { success: false, message: 'Invalid destination slug' },
        { status: 400 }
      );
    }

    const cleanRoutes = routes.map((route) => ({
      name: String(route.name || '').trim(),
      boardingPoint: String(route.boardingPoint || '').trim(),
      dropPoint: String(route.dropPoint || '').trim(),
      busType: String(route.busType || '').trim(),
      operator: String(route.operator || '').trim(),
      departureTime: String(route.departureTime || '').trim(),
      fare: String(route.fare || '').trim(),
      notes: String(route.notes || '').trim(),
    }));

    if (cleanRoutes.some((route) => !route.name)) {
      return NextResponse.json(
        {
          success: false,
          message: 'Every bus route must have a route or operator name',
        },
        { status: 400 }
      );
    }

    const cleanImages = images.map((image) => ({
      url: String(image.url || '').trim(),
      alt: String(image.alt || '').trim(),
      caption: String(image.caption || '').trim(),
    }));

    if (cleanImages.some((image) => !image.url)) {
      return NextResponse.json(
        { success: false, message: 'Every image must have a URL' },
        { status: 400 }
      );
    }

    const existing = await BusRoute.findOne({
      slug: normalizedSlug,
    });

    if (existing) {
      // Update destination information while preserving existing routes.
      existing.destination = destination.trim();
      existing.state = String(state).trim();
      existing.description = String(description).trim();

      // Add new operators/routes to the same destination.
      existing.routes.push(...cleanRoutes);

      // Preserve existing gallery images and add new ones.
      existing.images.push(...cleanImages);

      await existing.save();

      return NextResponse.json(
        {
          success: true,
          message: 'Bus routes added to the existing destination',
          busRoute: existing,
        },
        { status: 200 }
      );
    }

    // First submission creates the destination page.
    const newBusRoute = await BusRoute.create({
      slug: normalizedSlug,
      destination: destination.trim(),
      state: String(state).trim(),
      description: String(description).trim(),
      routes: cleanRoutes,
      images: cleanImages,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Destination and bus routes created successfully',
        busRoute: newBusRoute,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/bus-routes error:', error);

    if (error.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          message: 'This destination was created by another request. Please submit again.',
        },
        { status: 409 }
      );
    }

    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Failed to save bus routes' },
      { status: 500 }
    );
  }
}
